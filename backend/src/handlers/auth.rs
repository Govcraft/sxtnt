//! Authentication handlers

use axum::{extract::State, Json};

use crate::error::AppError;
use crate::models::{CreateUserRequest, UserInfo};
use crate::AppState;

/// GET /me - Get current authenticated user
/// Note: In production, this would extract user ID from JWT claims
pub async fn get_current_user(
    State(state): State<AppState>,
    // TODO: Add JWT claims extraction
) -> Result<Json<UserInfo>, AppError> {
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
    .fetch_optional(&state.db)
    .await?
    .ok_or_else(|| AppError::not_found("No users found"))?;

    Ok(Json(user))
}

/// POST /auth/sync - Sync user from frontend (called after OAuth)
pub async fn sync_user(
    State(state): State<AppState>,
    Json(request): Json<CreateUserRequest>,
) -> Result<Json<UserInfo>, AppError> {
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
    .fetch_one(&state.db)
    .await?;

    Ok(Json(user))
}
