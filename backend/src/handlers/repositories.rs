//! Repository management handlers

use acton_service::prelude::*;

use crate::error::AppError;
use crate::models::{AddRepositoryRequest, RepositoryInfo};
use crate::services::GitHubService;

/// GET /repositories - List user's tracked repositories
pub async fn list_repositories(
    State(state): State<AppState>,
    // TODO: Extract user_id from JWT
) -> std::result::Result<Json<Vec<RepositoryInfo>>, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // For now, list all repos (in production, filter by user_id from JWT)
    let repos = sqlx::query_as!(
        RepositoryInfo,
        r#"
        SELECT
            id,
            github_repo_id,
            owner,
            name,
            full_name,
            is_active,
            last_synced_at,
            sync_status
        FROM user_repositories
        ORDER BY full_name
        "#
    )
    .fetch_all(&db)
    .await?;

    Ok(Json(repos))
}

/// POST /repositories - Add a repository to track
pub async fn add_repository(
    State(state): State<AppState>,
    // TODO: Extract user_id from JWT
    Json(request): Json<AddRepositoryRequest>,
) -> std::result::Result<Json<RepositoryInfo>, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // For now, use user_id = 1 (in production, get from JWT)
    let user_id: i64 = 1;
    let full_name = format!("{}/{}", request.owner, request.name);

    let repo = sqlx::query_as!(
        RepositoryInfo,
        r#"
        INSERT INTO user_repositories (user_id, github_repo_id, owner, name, full_name)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (user_id, github_repo_id) DO UPDATE
        SET
            is_active = true,
            updated_at = NOW()
        RETURNING
            id,
            github_repo_id,
            owner,
            name,
            full_name,
            is_active,
            last_synced_at,
            sync_status
        "#,
        user_id,
        request.github_repo_id,
        request.owner,
        request.name,
        full_name,
    )
    .fetch_one(&db)
    .await?;

    Ok(Json(repo))
}

/// DELETE /repositories/:repo_id - Remove a repository
pub async fn remove_repository(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<StatusCode, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let result = sqlx::query!(
        r#"DELETE FROM user_repositories WHERE id = $1"#,
        repo_id
    )
    .execute(&db)
    .await?;

    if result.rows_affected() == 0 {
        return Err(AppError::not_found("Repository not found"));
    }

    Ok(StatusCode::NO_CONTENT)
}

/// POST /repositories/:repo_id/toggle - Toggle repository active status
pub async fn toggle_repository(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<Json<RepositoryInfo>, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let repo = sqlx::query_as!(
        RepositoryInfo,
        r#"
        UPDATE user_repositories
        SET is_active = NOT is_active, updated_at = NOW()
        WHERE id = $1
        RETURNING
            id,
            github_repo_id,
            owner,
            name,
            full_name,
            is_active,
            last_synced_at,
            sync_status
        "#,
        repo_id
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Repository not found"))?;

    Ok(Json(repo))
}

/// GET /repositories/available - List available GitHub repos for user
pub async fn list_available_repositories(
    State(state): State<AppState>,
) -> std::result::Result<Json<Vec<GitHubRepoInfo>>, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Get first user's access token (in production, get from JWT user)
    let user = sqlx::query!(r#"SELECT access_token_encrypted FROM users LIMIT 1"#)
        .fetch_optional(&db)
        .await?
        .ok_or_else(|| AppError::not_found("No users found"))?;

    let access_token = user
        .access_token_encrypted
        .ok_or_else(|| AppError::forbidden("No GitHub access token"))?;

    // Fetch repos from GitHub
    let github =
        GitHubService::new(&access_token).map_err(|e| AppError::internal(e.to_string()))?;

    let repos = github
        .get_user_repositories()
        .await
        .map_err(|e| AppError::internal(e.to_string()))?;

    let repo_infos: Vec<GitHubRepoInfo> = repos
        .into_iter()
        .map(|r| GitHubRepoInfo {
            github_repo_id: r.id,
            owner: r.owner.login,
            name: r.name,
            full_name: r.full_name,
            open_issues_count: r.open_issues_count,
        })
        .collect();

    Ok(Json(repo_infos))
}

/// GitHub repository info for selection
#[derive(Debug, Serialize)]
pub struct GitHubRepoInfo {
    pub github_repo_id: i64,
    pub owner: String,
    pub name: String,
    pub full_name: String,
    pub open_issues_count: i32,
}
