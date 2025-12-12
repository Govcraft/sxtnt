//! Authentication handlers

use acton_service::prelude::*;
use serde::Deserialize;
use tracing::debug;

use crate::error::AppError;
use crate::models::{CreateUserRequest, UserInfo};

/// Request to refresh a user's access token
#[derive(Debug, Deserialize)]
pub struct RefreshTokenRequest {
    pub github_id: i64,
    pub access_token: String,
}

/// GET /me - Get current authenticated user
/// Note: In production, this would extract user ID from JWT claims
pub async fn get_current_user(
    State(state): State<AppState>,
    // TODO: Add JWT claims extraction
) -> std::result::Result<Json<UserInfo>, AppError> {
    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // For now, return a placeholder - in production this would use JWT claims
    // Placeholder: get first user for testing
    let user = sqlx::query_as!(
        UserInfo,
        r#"
        SELECT id, github_id, username, email, avatar_url
        FROM users
        LIMIT 1
        "#
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("No users found"))?;

    Ok(Json(user))
}

/// POST /auth/sync - Sync user from frontend (called after OAuth)
pub async fn sync_user(
    State(state): State<AppState>,
    Json(request): Json<CreateUserRequest>,
) -> std::result::Result<Json<UserInfo>, AppError> {
    debug!(
        "Syncing user: github_id={}, username={}, has_token={}",
        request.github_id,
        request.username,
        request.access_token.is_some()
    );

    // Get database pool from framework-managed state
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Upsert user based on GitHub ID
    let user = sqlx::query_as!(
        UserInfo,
        r#"
        INSERT INTO users (github_id, username, email, avatar_url, access_token_encrypted)
        VALUES ($1, $2, $3, $4, $5)
        ON CONFLICT (github_id) DO UPDATE
        SET
            username = EXCLUDED.username,
            email = EXCLUDED.email,
            avatar_url = EXCLUDED.avatar_url,
            access_token_encrypted = COALESCE(EXCLUDED.access_token_encrypted, users.access_token_encrypted),
            updated_at = NOW()
        RETURNING id, github_id, username, email, avatar_url
        "#,
        request.github_id,
        request.username,
        request.email,
        request.avatar_url,
        request.access_token,
    )
    .fetch_one(&db)
    .await?;

    Ok(Json(user))
}

/// POST /auth/refresh - Refresh user's access token
/// Called when OAuth permissions change or token expires
pub async fn refresh_token(
    State(state): State<AppState>,
    Json(request): Json<RefreshTokenRequest>,
) -> std::result::Result<StatusCode, AppError> {
    debug!(
        "Refreshing token for github_id={}, token_length={}",
        request.github_id,
        request.access_token.len()
    );

    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Update the access token for the user
    let result = sqlx::query!(
        r#"
        UPDATE users
        SET access_token_encrypted = $2, updated_at = NOW()
        WHERE github_id = $1
        "#,
        request.github_id,
        request.access_token,
    )
    .execute(&db)
    .await?;

    if result.rows_affected() == 0 {
        return Err(AppError::not_found("User not found"));
    }

    Ok(StatusCode::NO_CONTENT)
}
