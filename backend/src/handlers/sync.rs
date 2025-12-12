//! Sync and analysis handlers

use acton_service::prelude::*;
use serde::Serialize;

use crate::error::AppError;
use crate::workers::{analyze_issue_by_id, sync_repo_by_id};
use crate::Services;

/// Sync status response
#[derive(Debug, Serialize)]
pub struct SyncStatusResponse {
    pub repo_id: i64,
    pub full_name: String,
    pub sync_status: String,
    pub last_synced_at: Option<chrono::DateTime<chrono::Utc>>,
    pub sync_error: Option<String>,
    pub issue_count: i64,
    pub analyzed_count: i64,
}

/// GET /sync/status - Get sync status for all repositories
pub async fn get_sync_status(
    State(state): State<AppState>,
) -> std::result::Result<Json<Vec<SyncStatusResponse>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let statuses = sqlx::query_as!(
        SyncStatusResponse,
        r#"
        SELECT
            ur.id as repo_id,
            ur.full_name,
            COALESCE(ur.sync_status, 'pending') as "sync_status!",
            ur.last_synced_at,
            ur.sync_error,
            COALESCE(COUNT(ci.id), 0) as "issue_count!",
            COALESCE(COUNT(ci.id) FILTER (WHERE ci.ai_analyzed_at IS NOT NULL), 0) as "analyzed_count!"
        FROM user_repositories ur
        LEFT JOIN cached_issues ci ON ur.id = ci.repo_id
        WHERE ur.is_active = true
        GROUP BY ur.id, ur.full_name, ur.sync_status, ur.last_synced_at, ur.sync_error
        ORDER BY ur.full_name
        "#
    )
    .fetch_all(&db)
    .await?;

    Ok(Json(statuses))
}

/// POST /sync/trigger - Trigger sync for all repositories
pub async fn trigger_sync_all(
    State(state): State<AppState>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Mark all active repos as pending sync
    sqlx::query!(
        r#"
        UPDATE user_repositories
        SET sync_status = 'pending', updated_at = NOW()
        WHERE is_active = true
        "#
    )
    .execute(&db)
    .await?;

    // The background worker will pick these up
    Ok(StatusCode::ACCEPTED)
}

/// POST /sync/repositories/:repo_id - Trigger sync for a specific repository
pub async fn trigger_sync_repo(
    State(state): State<AppState>,
    Extension(services): Extension<Services>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Verify repo exists
    let repo_exists = sqlx::query!(
        r#"SELECT 1 as exists FROM user_repositories WHERE id = $1"#,
        repo_id
    )
    .fetch_optional(&db)
    .await?;

    if repo_exists.is_none() {
        return Err(AppError::not_found("Repository not found"));
    }

    // Reset sync status to pending (clears any previous failure state)
    // This allows failed repos to be retried after token refresh
    sqlx::query!(
        r#"
        UPDATE user_repositories
        SET sync_status = 'pending', sync_error = NULL, updated_at = NOW()
        WHERE id = $1
        "#,
        repo_id
    )
    .execute(&db)
    .await?;

    // Submit immediate sync task to background worker
    let db_clone = db.clone();
    let task_id = format!("sync-repo-{}", repo_id);

    services
        .worker
        .submit(task_id, move || async move {
            sync_repo_by_id(&db_clone, repo_id).await
        })
        .await;

    Ok(StatusCode::ACCEPTED)
}

/// POST /issues/:issue_id/analyze - Trigger AI analysis for a specific issue
pub async fn trigger_issue_analysis(
    State(state): State<AppState>,
    Extension(services): Extension<Services>,
    Path(issue_id): Path<i64>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Verify issue exists
    let issue_exists = sqlx::query!(
        r#"SELECT 1 as exists FROM cached_issues WHERE id = $1"#,
        issue_id
    )
    .fetch_optional(&db)
    .await?;

    if issue_exists.is_none() {
        return Err(AppError::not_found("Issue not found"));
    }

    // Submit immediate analysis task to background worker
    let db_clone = db.clone();
    let ai_service = services.ai_service.clone();
    let task_id = format!("analyze-issue-{}", issue_id);

    services
        .worker
        .submit(task_id, move || async move {
            analyze_issue_by_id(&db_clone, &ai_service, issue_id).await
        })
        .await;

    Ok(StatusCode::ACCEPTED)
}

/// POST /repositories/:repo_id/analyze - Trigger AI analysis for all issues in a repository
pub async fn trigger_repo_analysis(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<Json<AnalysisTriggerResponse>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Verify repo exists
    let repo_exists = sqlx::query!(
        r#"SELECT 1 as exists FROM user_repositories WHERE id = $1"#,
        repo_id
    )
    .fetch_optional(&db)
    .await?;

    if repo_exists.is_none() {
        return Err(AppError::not_found("Repository not found"));
    }

    // Reset analysis for all issues in repo
    let result = sqlx::query!(
        r#"
        UPDATE cached_issues
        SET ai_analyzed_at = NULL
        WHERE repo_id = $1
        "#,
        repo_id
    )
    .execute(&db)
    .await?;

    Ok(Json(AnalysisTriggerResponse {
        issues_queued: result.rows_affected() as i64,
    }))
}

/// Response for analysis trigger
#[derive(Debug, Serialize)]
pub struct AnalysisTriggerResponse {
    pub issues_queued: i64,
}
