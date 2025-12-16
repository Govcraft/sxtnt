//! Issue handlers

use acton_service::prelude::*;
use serde::Deserialize;

use crate::error::AppError;
use crate::models::{IssueDetail, IssueInfo, IssueInfoRow, LivingSummaryInfo};

/// Query parameters for listing issues
#[derive(Debug, Deserialize)]
pub struct ListIssuesQuery {
    pub limit: Option<i64>,
    pub offset: Option<i64>,
    /// Filter by state: "open", "closed", or "all". Defaults to "open"
    pub state: Option<String>,
}

/// GET /repositories/:repo_id/issues - List issues for a repository
/// Defaults to showing only open issues (issues that need attention)
pub async fn list_issues(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
    Query(query): Query<ListIssuesQuery>,
) -> std::result::Result<Json<Vec<IssueInfo>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let limit = query.limit.unwrap_or(100).min(500);
    let offset = query.offset.unwrap_or(0);
    let state_filter = query.state.as_deref().unwrap_or("open");

    let rows = if state_filter == "all" {
        sqlx::query_as!(
            IssueInfoRow,
            r#"
            SELECT
                id,
                issue_number,
                title,
                body,
                state,
                author_username,
                author_avatar_url,
                labels,
                assignees,
                COALESCE(reactions_total, 0) as "reactions_total!",
                COALESCE(comment_count, 0) as "comment_count!",
                github_created_at,
                github_updated_at,
                html_url,
                ai_priority,
                ai_priority_score,
                ai_demand_signal,
                ai_summary,
                ai_analyzed_at
            FROM cached_issues
            WHERE repo_id = $1
            ORDER BY github_updated_at DESC
            LIMIT $2 OFFSET $3
            "#,
            repo_id,
            limit,
            offset
        )
        .fetch_all(&db)
        .await?
    } else {
        sqlx::query_as!(
            IssueInfoRow,
            r#"
            SELECT
                id,
                issue_number,
                title,
                body,
                state,
                author_username,
                author_avatar_url,
                labels,
                assignees,
                COALESCE(reactions_total, 0) as "reactions_total!",
                COALESCE(comment_count, 0) as "comment_count!",
                github_created_at,
                github_updated_at,
                html_url,
                ai_priority,
                ai_priority_score,
                ai_demand_signal,
                ai_summary,
                ai_analyzed_at
            FROM cached_issues
            WHERE repo_id = $1 AND state = $4
            ORDER BY github_updated_at DESC
            LIMIT $2 OFFSET $3
            "#,
            repo_id,
            limit,
            offset,
            state_filter
        )
        .fetch_all(&db)
        .await?
    };

    let issues: Vec<IssueInfo> = rows.into_iter().map(IssueInfo::from).collect();

    Ok(Json(issues))
}

/// GET /issues/:issue_id - Get issue details with full AI analysis
pub async fn get_issue(
    State(state): State<AppState>,
    Path(issue_id): Path<i64>,
) -> std::result::Result<Json<IssueDetail>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let issue = sqlx::query_as!(
        crate::models::CachedIssue,
        r#"SELECT * FROM cached_issues WHERE id = $1"#,
        issue_id
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Issue not found"))?;

    Ok(Json(IssueDetail::from(issue)))
}

/// GET /issues/:issue_id/summary - Get living summary for an issue
pub async fn get_issue_summary(
    State(state): State<AppState>,
    Path(issue_id): Path<i64>,
) -> std::result::Result<Json<LivingSummaryInfo>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let summary = sqlx::query_as!(
        crate::models::LivingSummary,
        r#"SELECT * FROM living_summaries WHERE issue_id = $1"#,
        issue_id
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Summary not generated yet"))?;

    Ok(Json(LivingSummaryInfo::from(summary)))
}

/// Search query for issues
#[derive(Debug, Deserialize)]
pub struct SearchIssuesQuery {
    pub q: String,
    pub limit: Option<i64>,
}

/// POST /issues/search - Search issues across repositories
pub async fn search_issues(
    State(state): State<AppState>,
    Json(query): Json<SearchIssuesQuery>,
) -> std::result::Result<Json<Vec<IssueInfo>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let limit = query.limit.unwrap_or(50).min(100);
    let search_term = format!("%{}%", query.q);

    let rows = sqlx::query_as!(
        IssueInfoRow,
        r#"
        SELECT
            id,
            issue_number,
            title,
            body,
            state,
            author_username,
            author_avatar_url,
            labels,
            assignees,
            COALESCE(reactions_total, 0) as "reactions_total!",
            COALESCE(comment_count, 0) as "comment_count!",
            github_created_at,
            github_updated_at,
            html_url,
            ai_priority,
            ai_priority_score,
            ai_demand_signal,
            ai_summary,
            ai_analyzed_at
        FROM cached_issues
        WHERE (title ILIKE $1 OR body ILIKE $1 OR ai_summary ILIKE $1)
        ORDER BY github_updated_at DESC
        LIMIT $2
        "#,
        search_term,
        limit
    )
    .fetch_all(&db)
    .await?;

    let issues: Vec<IssueInfo> = rows.into_iter().map(IssueInfo::from).collect();

    Ok(Json(issues))
}
