//! Sextant Backend Service
//!
//! AI-powered issue intelligence backend using acton-service

use std::sync::Arc;
use std::time::Duration;

use acton_service::prelude::*;
use anyhow::Result;
use axum::{
    routing::{delete, get, post},
    Router,
};
use sqlx::postgres::PgPoolOptions;
use tower_http::cors::{Any, CorsLayer};
use tracing::info;

mod error;
mod handlers;
mod models;
mod services;
mod workers;

use services::AIService;
use workers::{run_github_sync, run_ai_analysis};

/// Shared application state
#[derive(Clone)]
pub struct AppState {
    pub db: sqlx::PgPool,
    pub ai_service: Arc<AIService>,
    pub worker: Arc<BackgroundWorker>,
}

#[tokio::main]
async fn main() -> Result<()> {
    // Load environment variables
    dotenvy::dotenv().ok();

    // Initialize tracing
    tracing_subscriber::fmt()
        .with_env_filter(
            tracing_subscriber::EnvFilter::from_default_env()
                .add_directive("sxtnt_backend=info".parse()?)
                .add_directive("tower_http=debug".parse()?),
        )
        .init();

    info!("Starting Sextant backend service");

    // Connect to database
    let database_url = std::env::var("DATABASE_URL")
        .unwrap_or_else(|_| "postgres://localhost/sxtnt".to_string());

    let db_pool = PgPoolOptions::new()
        .max_connections(20)
        .connect(&database_url)
        .await?;

    info!("Connected to database");

    // Initialize AI service
    let openai_api_key = std::env::var("OPENAI_API_KEY")
        .expect("OPENAI_API_KEY must be set");
    let ai_service = Arc::new(AIService::new(&openai_api_key));

    // Create actor runtime and background worker
    let mut runtime = ActonApp::launch_async().await;
    let worker = BackgroundWorker::spawn(&mut runtime).await?;
    let worker = Arc::new(worker);

    // Create app state
    let state = AppState {
        db: db_pool.clone(),
        ai_service: ai_service.clone(),
        worker: worker.clone(),
    };

    // Build API routes
    let api_routes = Router::new()
        // Auth
        .route("/me", get(handlers::auth::get_current_user))
        .route("/auth/sync", post(handlers::auth::sync_user))
        // Repositories
        .route("/repositories", get(handlers::repositories::list_repositories))
        .route("/repositories", post(handlers::repositories::add_repository))
        .route("/repositories/available", get(handlers::repositories::list_available_repositories))
        .route("/repositories/{repo_id}", delete(handlers::repositories::remove_repository))
        .route("/repositories/{repo_id}/toggle", post(handlers::repositories::toggle_repository))
        // Issues
        .route("/repositories/{repo_id}/issues", get(handlers::issues::list_issues))
        .route("/issues/search", post(handlers::issues::search_issues))
        .route("/issues/{issue_id}", get(handlers::issues::get_issue))
        .route("/issues/{issue_id}/summary", get(handlers::issues::get_issue_summary))
        // Themes
        .route("/repositories/{repo_id}/themes", get(handlers::themes::list_themes))
        .route("/themes/{theme_id}", get(handlers::themes::get_theme))
        .route("/themes/{theme_id}/issues", get(handlers::themes::get_theme_issues))
        // Sync
        .route("/sync/status", get(handlers::sync::get_sync_status))
        .route("/sync/trigger", post(handlers::sync::trigger_sync_all))
        .route("/sync/repositories/{repo_id}", post(handlers::sync::trigger_sync_repo))
        // Analysis
        .route("/issues/{issue_id}/analyze", post(handlers::sync::trigger_issue_analysis))
        .route("/repositories/{repo_id}/analyze", post(handlers::sync::trigger_repo_analysis));

    // Build the full app
    let app = Router::new()
        .nest("/api/v1", api_routes)
        .route("/health", get(health))
        .route("/ready", get(readiness))
        .layer(CorsLayer::new()
            .allow_origin(Any)
            .allow_methods(Any)
            .allow_headers(Any))
        .with_state(state);

    // Start periodic background sync tasks
    let sync_db = db_pool.clone();
    let analysis_db = db_pool.clone();
    let analysis_ai = ai_service.clone();

    // Periodic GitHub sync (every 5 minutes)
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(Duration::from_secs(300));
        loop {
            interval.tick().await;
            if let Err(e) = run_github_sync(&sync_db).await {
                tracing::error!("Periodic GitHub sync failed: {}", e);
            }
        }
    });

    // Periodic AI analysis (every 1 minute)
    tokio::spawn(async move {
        let mut interval = tokio::time::interval(Duration::from_secs(60));
        loop {
            interval.tick().await;
            if let Err(e) = run_ai_analysis(&analysis_db, &analysis_ai).await {
                tracing::error!("Periodic AI analysis failed: {}", e);
            }
        }
    });

    info!("Background workers started");

    // Start HTTP server
    let port = std::env::var("PORT").unwrap_or_else(|_| "8080".to_string());
    let addr = format!("0.0.0.0:{}", port);
    let listener = tokio::net::TcpListener::bind(&addr).await?;

    info!("Listening on {}", addr);

    axum::serve(listener, app).await?;

    Ok(())
}

/// Health check endpoint
async fn health() -> &'static str {
    "OK"
}

/// Readiness check endpoint
async fn readiness() -> &'static str {
    "Ready"
}
