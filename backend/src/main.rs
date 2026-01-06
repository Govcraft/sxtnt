//! Sextant Backend Service
//!
//! AI-powered issue intelligence backend using acton-service

use std::sync::Arc;
use std::time::Duration;

use acton_reactive::prelude::*;
use acton_service::prelude::*;
use axum::routing::{delete, get, post};
use tracing::info;

mod error;
mod handlers;
mod models;
mod services;
mod workers;

use services::AIService;
use workers::{run_ai_analysis, run_github_sync};

/// Custom services shared via Extension
/// (non-serializable types that can't go in Config<T>)
#[derive(Clone)]
pub struct Services {
    pub ai_service: Arc<AIService>,
    pub worker: Arc<BackgroundWorker>,
}

#[tokio::main]
async fn main() -> anyhow::Result<()> {
    // Load environment variables
    dotenvy::dotenv().ok();

    // Load config - database URL comes from ACTON_DATABASE_URL env var or config.toml [database] section
    let config = Config::load()?;

    // Build AppState BEFORE ServiceBuilder so we can share it with background workers
    // The framework manages the database pool via DatabasePoolAgent
    // Skip tracing here - ServiceBuilder will initialize it
    let state = AppState::builder()
        .config(config.clone())
        .without_tracing()
        .build()
        .await?;

    // Clone state for background workers (cheap - uses Arc internally)
    let sync_state = state.clone();
    let analysis_state = state.clone();

    // Initialize AI service
    let openai_api_key = std::env::var("OPENAI_API_KEY").expect("OPENAI_API_KEY must be set");
    let ai_service = Arc::new(AIService::new(&openai_api_key));
    let analysis_ai = ai_service.clone();

    // Create actor runtime and background worker
    // Use launch_async() since we're already in a tokio runtime (#[tokio::main])
    let mut runtime = ActonApp::launch_async().await;
    let worker = BackgroundWorker::spawn(&mut runtime).await?;
    let worker = Arc::new(worker);

    // Create services extension for custom (non-serializable) services
    let services = Services {
        ai_service: ai_service.clone(),
        worker: worker.clone(),
    };

    // Build versioned API routes using VersionedApiBuilder
    // Handlers use State<AppState> for DB access + Extension<Services> for custom services
    let routes = VersionedApiBuilder::new()
        .with_base_path("/api")
        .add_version(ApiVersion::V1, |router| {
            router
                // Auth
                .route("/me", get(handlers::auth::get_current_user))
                .route("/auth/sync", post(handlers::auth::sync_user))
                .route("/auth/refresh", post(handlers::auth::refresh_token))
                // Repositories
                .route(
                    "/repositories",
                    get(handlers::repositories::list_repositories)
                        .post(handlers::repositories::add_repository),
                )
                .route(
                    "/repositories/available",
                    get(handlers::repositories::list_available_repositories),
                )
                .route(
                    "/repositories/{repo_id}",
                    delete(handlers::repositories::remove_repository),
                )
                .route(
                    "/repositories/{repo_id}/toggle",
                    post(handlers::repositories::toggle_repository),
                )
                // Issues
                .route(
                    "/repositories/{repo_id}/issues",
                    get(handlers::issues::list_issues),
                )
                .route("/issues/search", post(handlers::issues::search_issues))
                .route("/issues/{issue_id}", get(handlers::issues::get_issue))
                .route(
                    "/issues/{issue_id}/summary",
                    get(handlers::issues::get_issue_summary),
                )
                // Themes
                .route(
                    "/repositories/{repo_id}/themes",
                    get(handlers::themes::list_themes),
                )
                .route("/themes/{theme_id}", get(handlers::themes::get_theme))
                .route(
                    "/themes/{theme_id}/issues",
                    get(handlers::themes::get_theme_issues),
                )
                // Sync
                .route("/sync/status", get(handlers::sync::get_sync_status))
                .route("/sync/trigger", post(handlers::sync::trigger_sync_all))
                .route(
                    "/sync/repositories/{repo_id}",
                    post(handlers::sync::trigger_sync_repo),
                )
                // Analysis
                .route(
                    "/issues/{issue_id}/analyze",
                    post(handlers::sync::trigger_issue_analysis),
                )
                .route(
                    "/repositories/{repo_id}/analyze",
                    post(handlers::sync::trigger_repo_analysis),
                )
                // Goals (Roadmap)
                .route(
                    "/repositories/{repo_id}/goals",
                    get(handlers::goals::list_goals).post(handlers::goals::create_goal),
                )
                .route(
                    "/goals/{goal_id}",
                    get(handlers::goals::get_goal)
                        .patch(handlers::goals::update_goal)
                        .delete(handlers::goals::delete_goal),
                )
                .route(
                    "/goals/{goal_id}/issues",
                    get(handlers::goals::get_goal_issues).post(handlers::goals::link_issues),
                )
                .route(
                    "/goals/{goal_id}/issues/{issue_id}",
                    delete(handlers::goals::unlink_issue),
                )
                // Add Services extension for custom services (AI, background worker)
                .layer(Extension(services.clone()))
        })
        .build_routes();

    // Background workers will be started after ServiceBuilder initializes tracing

    // Build the service with the pre-built state
    // - Uses the AppState we created (shares DB pool with background workers)
    // - Adds /health and /ready endpoints
    let service = ServiceBuilder::new()
        .with_config(config)
        .with_routes(routes)
        .with_state(state)
        .build();

    // Now that tracing is initialized, log startup and start background workers
    info!("Starting Sextant backend service");

    // Start periodic background sync tasks
    // These use the cloned state which shares the same Arc<RwLock<Option<PgPool>>>

    // Periodic GitHub sync (every 5 minutes, runs immediately on startup)
    tokio::spawn(async move {
        // Run immediately on startup
        if let Some(db) = sync_state.db().await {
            info!("Running initial GitHub sync");
            if let Err(e) = run_github_sync(&db).await {
                tracing::error!("Initial GitHub sync failed: {}", e);
            }
        }

        // Then run periodically
        let mut interval = tokio::time::interval(Duration::from_secs(300));
        loop {
            interval.tick().await;
            if let Some(db) = sync_state.db().await
                && let Err(e) = run_github_sync(&db).await
            {
                tracing::error!("Periodic GitHub sync failed: {}", e);
            }
        }
    });

    // Periodic AI analysis (every 1 minute, runs immediately on startup)
    tokio::spawn(async move {
        // Run immediately on startup
        if let Some(db) = analysis_state.db().await {
            info!("Running initial AI analysis");
            if let Err(e) = run_ai_analysis(&db, &analysis_ai).await {
                tracing::error!("Initial AI analysis failed: {}", e);
            }
        }

        // Then run periodically
        let mut interval = tokio::time::interval(Duration::from_secs(60));
        loop {
            interval.tick().await;
            if let Some(db) = analysis_state.db().await
                && let Err(e) = run_ai_analysis(&db, &analysis_ai).await
            {
                tracing::error!("Periodic AI analysis failed: {}", e);
            }
        }
    });

    info!("Background workers started");

    // Serve the application
    service.serve().await?;

    Ok(())
}
