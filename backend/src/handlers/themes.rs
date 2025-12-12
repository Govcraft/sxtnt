//! Theme handlers

use acton_service::prelude::*;

use crate::error::AppError;
use crate::models::{IssueInfo, IssueInfoRow, ThemeDetail, ThemeInfo};

/// GET /repositories/:repo_id/themes - List detected themes for a repository
pub async fn list_themes(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<Json<Vec<ThemeInfo>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let themes = sqlx::query_as!(
        crate::models::DetectedTheme,
        r#"
        SELECT *
        FROM detected_themes
        WHERE repo_id = $1
        ORDER BY issue_count DESC NULLS LAST
        "#,
        repo_id
    )
    .fetch_all(&db)
    .await?;

    let theme_infos: Vec<ThemeInfo> = themes.into_iter().map(ThemeInfo::from).collect();

    Ok(Json(theme_infos))
}

/// GET /themes/:theme_id - Get theme details with associated issues
pub async fn get_theme(
    State(state): State<AppState>,
    Path(theme_id): Path<i64>,
) -> std::result::Result<Json<ThemeDetail>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Get theme
    let theme = sqlx::query_as!(
        crate::models::DetectedTheme,
        r#"SELECT * FROM detected_themes WHERE id = $1"#,
        theme_id
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Theme not found"))?;

    // Get associated issue IDs
    let issue_ids: Vec<i64> = sqlx::query_scalar!(
        r#"
        SELECT issue_id
        FROM theme_issues
        WHERE theme_id = $1
        ORDER BY relevance_score DESC NULLS LAST
        "#,
        theme_id
    )
    .fetch_all(&db)
    .await?;

    Ok(Json(ThemeDetail {
        info: ThemeInfo::from(theme),
        issue_ids,
    }))
}

/// GET /themes/:theme_id/issues - Get issues for a theme
pub async fn get_theme_issues(
    State(state): State<AppState>,
    Path(theme_id): Path<i64>,
) -> std::result::Result<Json<Vec<IssueInfo>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let rows = sqlx::query_as!(
        IssueInfoRow,
        r#"
        SELECT
            ci.id,
            ci.issue_number,
            ci.title,
            ci.body,
            ci.state,
            ci.author_username,
            ci.author_avatar_url,
            ci.labels,
            ci.assignees,
            COALESCE(ci.reactions_total, 0) as "reactions_total!",
            COALESCE(ci.comment_count, 0) as "comment_count!",
            ci.github_created_at,
            ci.github_updated_at,
            ci.html_url,
            ci.ai_priority,
            ci.ai_priority_score,
            ci.ai_demand_signal,
            ci.ai_summary,
            ci.ai_analyzed_at
        FROM cached_issues ci
        JOIN theme_issues ti ON ci.id = ti.issue_id
        WHERE ti.theme_id = $1
        ORDER BY ti.relevance_score DESC NULLS LAST, ci.github_updated_at DESC
        "#,
        theme_id
    )
    .fetch_all(&db)
    .await?;

    let issues: Vec<IssueInfo> = rows.into_iter().map(IssueInfo::from).collect();

    Ok(Json(issues))
}
