//! Roadmap goals handlers

use acton_service::prelude::*;

use crate::error::AppError;
use crate::models::{
    CreateGoalRequest, GoalInfo, IssueInfo, IssueInfoRow, LinkIssuesRequest, RoadmapGoal,
    UpdateGoalRequest,
};

/// Row type for goal query with computed progress
#[derive(Debug, Clone, sqlx::FromRow)]
struct GoalRow {
    id: i64,
    repo_id: i64,
    title: String,
    description: Option<String>,
    status: String,
    target_release: Option<String>,
    created_at: chrono::DateTime<chrono::Utc>,
    updated_at: chrono::DateTime<chrono::Utc>,
    linked_issue_count: i64,
    closed_issue_count: i64,
}

impl From<GoalRow> for GoalInfo {
    fn from(row: GoalRow) -> Self {
        let progress = if row.linked_issue_count > 0 {
            ((row.closed_issue_count as f64 / row.linked_issue_count as f64) * 100.0) as i32
        } else {
            0
        };

        Self {
            id: row.id,
            title: row.title,
            description: row.description,
            status: row.status,
            target_release: row.target_release,
            linked_issue_count: row.linked_issue_count as i32,
            linked_pr_count: 0, // TODO: Track linked PRs separately
            progress,
            created_at: row.created_at,
            updated_at: row.updated_at,
        }
    }
}

/// GET /repositories/:repo_id/goals - List all goals for a repository
pub async fn list_goals(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
) -> std::result::Result<Json<Vec<GoalInfo>>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Get goals with computed progress from linked issues
    let rows = sqlx::query_as!(
        GoalRow,
        r#"
        SELECT
            g.id,
            g.repo_id,
            g.title,
            g.description,
            g.status,
            g.target_release,
            g.created_at,
            g.updated_at,
            COUNT(gi.issue_id) as "linked_issue_count!",
            COUNT(CASE WHEN ci.state = 'closed' THEN 1 END) as "closed_issue_count!"
        FROM roadmap_goals g
        LEFT JOIN goal_issues gi ON g.id = gi.goal_id
        LEFT JOIN cached_issues ci ON gi.issue_id = ci.id
        WHERE g.repo_id = $1
        GROUP BY g.id, g.repo_id, g.title, g.description, g.status, g.target_release, g.created_at, g.updated_at
        ORDER BY
            CASE g.status
                WHEN 'in_progress' THEN 1
                WHEN 'planned' THEN 2
                WHEN 'completed' THEN 3
                WHEN 'deferred' THEN 4
            END,
            g.updated_at DESC
        "#,
        repo_id
    )
    .fetch_all(&db)
    .await?;

    let goals: Vec<GoalInfo> = rows.into_iter().map(GoalInfo::from).collect();

    Ok(Json(goals))
}

/// GET /goals/:goal_id - Get a single goal with details
pub async fn get_goal(
    State(state): State<AppState>,
    Path(goal_id): Path<i64>,
) -> std::result::Result<Json<GoalInfo>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let row = sqlx::query_as!(
        GoalRow,
        r#"
        SELECT
            g.id,
            g.repo_id,
            g.title,
            g.description,
            g.status,
            g.target_release,
            g.created_at,
            g.updated_at,
            COUNT(gi.issue_id) as "linked_issue_count!",
            COUNT(CASE WHEN ci.state = 'closed' THEN 1 END) as "closed_issue_count!"
        FROM roadmap_goals g
        LEFT JOIN goal_issues gi ON g.id = gi.goal_id
        LEFT JOIN cached_issues ci ON gi.issue_id = ci.id
        WHERE g.id = $1
        GROUP BY g.id, g.repo_id, g.title, g.description, g.status, g.target_release, g.created_at, g.updated_at
        "#,
        goal_id
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Goal not found"))?;

    Ok(Json(GoalInfo::from(row)))
}

/// POST /repositories/:repo_id/goals - Create a new goal
pub async fn create_goal(
    State(state): State<AppState>,
    Path(repo_id): Path<i64>,
    Json(req): Json<CreateGoalRequest>,
) -> std::result::Result<Json<GoalInfo>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let status = req.status.unwrap_or_else(|| "planned".to_string());

    let goal = sqlx::query_as!(
        RoadmapGoal,
        r#"
        INSERT INTO roadmap_goals (repo_id, title, description, status, target_release)
        VALUES ($1, $2, $3, $4, $5)
        RETURNING id, repo_id, title, description, status, target_release, created_at, updated_at
        "#,
        repo_id,
        req.title,
        req.description,
        status,
        req.target_release
    )
    .fetch_one(&db)
    .await?;

    let mut info = GoalInfo::from(goal);
    info.linked_issue_count = 0;
    info.progress = 0;

    Ok(Json(info))
}

/// PATCH /goals/:goal_id - Update a goal
pub async fn update_goal(
    State(state): State<AppState>,
    Path(goal_id): Path<i64>,
    Json(req): Json<UpdateGoalRequest>,
) -> std::result::Result<Json<GoalInfo>, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Build dynamic update query
    let goal = sqlx::query_as!(
        RoadmapGoal,
        r#"
        UPDATE roadmap_goals
        SET
            title = COALESCE($2, title),
            description = COALESCE($3, description),
            status = COALESCE($4, status),
            target_release = COALESCE($5, target_release),
            updated_at = NOW()
        WHERE id = $1
        RETURNING id, repo_id, title, description, status, target_release, created_at, updated_at
        "#,
        goal_id,
        req.title,
        req.description,
        req.status,
        req.target_release
    )
    .fetch_optional(&db)
    .await?
    .ok_or_else(|| AppError::not_found("Goal not found"))?;

    // Recompute progress
    let row = sqlx::query_as!(
        GoalRow,
        r#"
        SELECT
            g.id,
            g.repo_id,
            g.title,
            g.description,
            g.status,
            g.target_release,
            g.created_at,
            g.updated_at,
            COUNT(gi.issue_id) as "linked_issue_count!",
            COUNT(CASE WHEN ci.state = 'closed' THEN 1 END) as "closed_issue_count!"
        FROM roadmap_goals g
        LEFT JOIN goal_issues gi ON g.id = gi.goal_id
        LEFT JOIN cached_issues ci ON gi.issue_id = ci.id
        WHERE g.id = $1
        GROUP BY g.id, g.repo_id, g.title, g.description, g.status, g.target_release, g.created_at, g.updated_at
        "#,
        goal.id
    )
    .fetch_one(&db)
    .await?;

    Ok(Json(GoalInfo::from(row)))
}

/// DELETE /goals/:goal_id - Delete a goal
pub async fn delete_goal(
    State(state): State<AppState>,
    Path(goal_id): Path<i64>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let result = sqlx::query!("DELETE FROM roadmap_goals WHERE id = $1", goal_id)
        .execute(&db)
        .await?;

    if result.rows_affected() == 0 {
        return Err(AppError::not_found("Goal not found"));
    }

    Ok(StatusCode::NO_CONTENT)
}

/// GET /goals/:goal_id/issues - Get issues linked to a goal
pub async fn get_goal_issues(
    State(state): State<AppState>,
    Path(goal_id): Path<i64>,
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
        JOIN goal_issues gi ON ci.id = gi.issue_id
        WHERE gi.goal_id = $1
        ORDER BY ci.github_updated_at DESC
        "#,
        goal_id
    )
    .fetch_all(&db)
    .await?;

    let issues: Vec<IssueInfo> = rows.into_iter().map(IssueInfo::from).collect();

    Ok(Json(issues))
}

/// POST /goals/:goal_id/issues - Link issues to a goal
pub async fn link_issues(
    State(state): State<AppState>,
    Path(goal_id): Path<i64>,
    Json(req): Json<LinkIssuesRequest>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    // Verify goal exists
    let _goal = sqlx::query_scalar!("SELECT id FROM roadmap_goals WHERE id = $1", goal_id)
        .fetch_optional(&db)
        .await?
        .ok_or_else(|| AppError::not_found("Goal not found"))?;

    // Insert all issue links (ignoring duplicates)
    for issue_id in req.issue_ids {
        sqlx::query!(
            r#"
            INSERT INTO goal_issues (goal_id, issue_id)
            VALUES ($1, $2)
            ON CONFLICT (goal_id, issue_id) DO NOTHING
            "#,
            goal_id,
            issue_id
        )
        .execute(&db)
        .await?;
    }

    // Update goal's updated_at timestamp
    sqlx::query!(
        "UPDATE roadmap_goals SET updated_at = NOW() WHERE id = $1",
        goal_id
    )
    .execute(&db)
    .await?;

    Ok(StatusCode::CREATED)
}

/// DELETE /goals/:goal_id/issues/:issue_id - Unlink an issue from a goal
pub async fn unlink_issue(
    State(state): State<AppState>,
    Path((goal_id, issue_id)): Path<(i64, i64)>,
) -> std::result::Result<StatusCode, AppError> {
    let db = state
        .db()
        .await
        .ok_or_else(|| AppError::internal("Database unavailable".to_string()))?;

    let result = sqlx::query!(
        "DELETE FROM goal_issues WHERE goal_id = $1 AND issue_id = $2",
        goal_id,
        issue_id
    )
    .execute(&db)
    .await?;

    if result.rows_affected() == 0 {
        return Err(AppError::not_found("Link not found"));
    }

    // Update goal's updated_at timestamp
    sqlx::query!(
        "UPDATE roadmap_goals SET updated_at = NOW() WHERE id = $1",
        goal_id
    )
    .execute(&db)
    .await?;

    Ok(StatusCode::NO_CONTENT)
}
