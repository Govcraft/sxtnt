//! AI analysis background worker

use anyhow::{Context, Result};
use sqlx::PgPool;
use std::sync::Arc;
use tracing::{error, info, warn};

use crate::services::ai::AIService;
use crate::services::github::GitHubIssue;

const BATCH_SIZE: i64 = 10;

/// Run a single AI analysis cycle for pending issues
pub async fn run_ai_analysis(db_pool: &PgPool, ai_service: &Arc<AIService>) -> Result<()> {
    // Analyze pending issues
    analyze_pending_issues(db_pool, ai_service).await?;

    // Also detect themes
    detect_themes(db_pool, ai_service).await?;

    Ok(())
}

/// Analyze issues that haven't been analyzed yet
async fn analyze_pending_issues(db_pool: &PgPool, ai_service: &Arc<AIService>) -> Result<()> {
    // Get issues needing analysis (never analyzed OR updated since last analysis)
    let issues = sqlx::query!(
        r#"
        SELECT
            ci.id,
            ci.github_issue_id,
            ci.issue_number,
            ci.title,
            ci.body,
            ci.state,
            ci.labels,
            ci.reactions_total,
            ci.reactions_plus_one,
            ci.reactions_minus_one,
            ci.reactions_heart,
            ci.comment_count,
            ci.github_created_at,
            ur.owner,
            ur.name as repo_name
        FROM cached_issues ci
        JOIN user_repositories ur ON ci.repo_id = ur.id
        WHERE ur.is_active = true
          AND (ci.ai_analyzed_at IS NULL OR ci.synced_at > ci.ai_analyzed_at)
        ORDER BY ci.synced_at DESC
        LIMIT $1
        "#,
        BATCH_SIZE
    )
    .fetch_all(db_pool)
    .await
    .context("Failed to fetch issues for analysis")?;

    if issues.is_empty() {
        return Ok(());
    }

    info!("Analyzing {} issues", issues.len());

    for issue in issues {
        // Convert to GitHubIssue format for AI service
        let labels: Vec<String> = issue.labels
            .as_ref()
            .and_then(|v| serde_json::from_value(v.clone()).ok())
            .unwrap_or_default();

        let github_issue = GitHubIssue {
            id: issue.github_issue_id,
            number: issue.issue_number,
            title: issue.title.clone(),
            body: issue.body.clone(),
            state: issue.state.clone(),
            user: crate::services::github::GitHubUser {
                id: 0,
                login: String::new(),
                avatar_url: None,
            },
            labels: labels.into_iter().map(|name| crate::services::github::GitHubLabel {
                id: 0,
                name,
                color: String::new(),
            }).collect(),
            assignees: vec![],
            reactions: crate::services::github::GitHubReactions {
                total_count: issue.reactions_total.unwrap_or(0),
                plus_one: issue.reactions_plus_one.unwrap_or(0),
                minus_one: issue.reactions_minus_one.unwrap_or(0),
                heart: issue.reactions_heart.unwrap_or(0),
                hooray: 0,
                laugh: 0,
                confused: 0,
                rocket: 0,
                eyes: 0,
            },
            comments: issue.comment_count.unwrap_or(0),
            html_url: String::new(),
            created_at: issue.github_created_at,
            updated_at: issue.github_created_at,
            pull_request: None,
        };

        match ai_service.analyze_issue(&github_issue).await {
            Ok(analysis) => {
                // Store analysis results
                if let Err(e) = sqlx::query!(
                    r#"
                    UPDATE cached_issues
                    SET
                        ai_priority = $2,
                        ai_priority_score = $3,
                        ai_priority_confidence = $4,
                        ai_demand_signal = $5,
                        ai_summary = $6,
                        ai_blockers = $7,
                        ai_suggested_labels = $8,
                        ai_sentiment = $9,
                        ai_analyzed_at = NOW(),
                        ai_analysis_version = 1
                    WHERE id = $1
                    "#,
                    issue.id,
                    analysis.priority,
                    analysis.priority_score,
                    analysis.confidence,
                    analysis.demand_signal,
                    analysis.summary,
                    serde_json::to_value(&analysis.blockers)?,
                    serde_json::to_value(&analysis.suggested_labels)?,
                    analysis.sentiment
                )
                .execute(db_pool)
                .await
                {
                    error!("Failed to store analysis for issue {}: {}", issue.id, e);
                }
            }
            Err(e) => {
                warn!("Failed to analyze issue {}: {}", issue.id, e);
                // Mark as analyzed anyway to avoid infinite retries
                let _ = sqlx::query!(
                    r#"UPDATE cached_issues SET ai_analyzed_at = NOW() WHERE id = $1"#,
                    issue.id
                )
                .execute(db_pool)
                .await;
            }
        }
    }

    Ok(())
}

/// Detect themes for repositories
async fn detect_themes(db_pool: &PgPool, ai_service: &Arc<AIService>) -> Result<()> {
    // Get repos that need theme detection:
    // - Have analyzed issues
    // - Either have no themes yet, OR have issues analyzed after last theme detection
    let repos = sqlx::query!(
        r#"
        SELECT DISTINCT ur.id, ur.owner, ur.name
        FROM user_repositories ur
        JOIN cached_issues ci ON ur.id = ci.repo_id
        WHERE ur.is_active = true
          AND ci.ai_analyzed_at IS NOT NULL
          AND (
              -- No themes exist for this repo yet
              NOT EXISTS (SELECT 1 FROM detected_themes dt WHERE dt.repo_id = ur.id)
              -- OR there are issues analyzed after the most recent theme detection
              OR EXISTS (
                  SELECT 1 FROM cached_issues ci2
                  JOIN detected_themes dt2 ON dt2.repo_id = ci2.repo_id
                  WHERE ci2.repo_id = ur.id
                    AND ci2.ai_analyzed_at > dt2.updated_at
              )
          )
        LIMIT 5
        "#
    )
    .fetch_all(db_pool)
    .await?;

    for repo in repos {
        if let Err(e) = detect_themes_for_repo(db_pool, ai_service, repo.id).await {
            error!("Failed to detect themes for repo {}: {}", repo.id, e);
        }
    }

    Ok(())
}

/// Detect themes for a single repository
async fn detect_themes_for_repo(db_pool: &PgPool, ai_service: &Arc<AIService>, repo_id: i64) -> Result<()> {
    info!("Detecting themes for repo {}", repo_id);

    // Get all analyzed issues for this repo (both open and closed)
    let issues = sqlx::query!(
        r#"
        SELECT
            issue_number,
            title,
            body,
            labels,
            reactions_total
        FROM cached_issues
        WHERE repo_id = $1 AND ai_analyzed_at IS NOT NULL
        ORDER BY github_updated_at DESC
        LIMIT 100
        "#,
        repo_id
    )
    .fetch_all(db_pool)
    .await?;

    if issues.len() < 3 {
        // Not enough issues for theme detection
        return Ok(());
    }

    // Convert to format for AI service
    let github_issues: Vec<GitHubIssue> = issues.iter().map(|i| {
        let labels: Vec<String> = i.labels
            .as_ref()
            .and_then(|v| serde_json::from_value(v.clone()).ok())
            .unwrap_or_default();

        GitHubIssue {
            id: 0,
            number: i.issue_number,
            title: i.title.clone(),
            body: i.body.clone(),
            state: "open".to_string(),
            user: crate::services::github::GitHubUser {
                id: 0,
                login: String::new(),
                avatar_url: None,
            },
            labels: labels.into_iter().map(|name| crate::services::github::GitHubLabel {
                id: 0,
                name,
                color: String::new(),
            }).collect(),
            assignees: vec![],
            reactions: crate::services::github::GitHubReactions {
                total_count: i.reactions_total.unwrap_or(0),
                plus_one: 0,
                minus_one: 0,
                heart: 0,
                hooray: 0,
                laugh: 0,
                confused: 0,
                rocket: 0,
                eyes: 0,
            },
            comments: 0,
            html_url: String::new(),
            created_at: chrono::Utc::now(),
            updated_at: chrono::Utc::now(),
            pull_request: None,
        }
    }).collect();

    // Detect themes
    let themes = ai_service.detect_themes(&github_issues).await?;

    // Clear old themes
    sqlx::query!("DELETE FROM detected_themes WHERE repo_id = $1", repo_id)
        .execute(db_pool)
        .await?;

    // Insert new themes
    for theme in themes {
        let theme_db_id = sqlx::query_scalar!(
            r#"
            INSERT INTO detected_themes (repo_id, theme_id, name, description, keywords, issue_count, trend, confidence)
            VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
            RETURNING id
            "#,
            repo_id,
            theme.id,
            theme.name,
            theme.description,
            serde_json::to_value(&theme.keywords)?,
            theme.issue_numbers.len() as i32,
            theme.trend,
            theme.confidence
        )
        .fetch_one(db_pool)
        .await?;

        // Link issues to theme
        for issue_number in theme.issue_numbers {
            let _ = sqlx::query!(
                r#"
                INSERT INTO theme_issues (theme_id, issue_id, relevance_score)
                SELECT $1, id, 80
                FROM cached_issues
                WHERE repo_id = $2 AND issue_number = $3
                ON CONFLICT DO NOTHING
                "#,
                theme_db_id,
                repo_id,
                issue_number
            )
            .execute(db_pool)
            .await;
        }
    }

    info!("Theme detection complete for repo {}", repo_id);

    Ok(())
}

/// Analyze a single issue by ID (for on-demand analysis)
pub async fn analyze_issue_by_id(db_pool: &PgPool, ai_service: &Arc<AIService>, issue_id: i64) -> Result<()> {
    let issue = sqlx::query!(
        r#"
        SELECT
            ci.id,
            ci.github_issue_id,
            ci.issue_number,
            ci.title,
            ci.body,
            ci.state,
            ci.labels,
            ci.reactions_total,
            ci.reactions_plus_one,
            ci.reactions_minus_one,
            ci.reactions_heart,
            ci.comment_count,
            ci.github_created_at,
            ur.owner,
            ur.name as repo_name
        FROM cached_issues ci
        JOIN user_repositories ur ON ci.repo_id = ur.id
        WHERE ci.id = $1
        "#,
        issue_id
    )
    .fetch_optional(db_pool)
    .await
    .context("Failed to fetch issue for analysis")?
    .ok_or_else(|| anyhow::anyhow!("Issue not found"))?;

    info!("Analyzing issue {} ({})", issue.issue_number, issue.title);

    let labels: Vec<String> = issue.labels
        .as_ref()
        .and_then(|v| serde_json::from_value(v.clone()).ok())
        .unwrap_or_default();

    let github_issue = GitHubIssue {
        id: issue.github_issue_id,
        number: issue.issue_number,
        title: issue.title.clone(),
        body: issue.body.clone(),
        state: issue.state.clone(),
        user: crate::services::github::GitHubUser {
            id: 0,
            login: String::new(),
            avatar_url: None,
        },
        labels: labels.into_iter().map(|name| crate::services::github::GitHubLabel {
            id: 0,
            name,
            color: String::new(),
        }).collect(),
        assignees: vec![],
        reactions: crate::services::github::GitHubReactions {
            total_count: issue.reactions_total.unwrap_or(0),
            plus_one: issue.reactions_plus_one.unwrap_or(0),
            minus_one: issue.reactions_minus_one.unwrap_or(0),
            heart: issue.reactions_heart.unwrap_or(0),
            hooray: 0,
            laugh: 0,
            confused: 0,
            rocket: 0,
            eyes: 0,
        },
        comments: issue.comment_count.unwrap_or(0),
        html_url: String::new(),
        created_at: issue.github_created_at,
        updated_at: issue.github_created_at,
        pull_request: None,
    };

    let analysis = ai_service.analyze_issue(&github_issue).await?;

    sqlx::query!(
        r#"
        UPDATE cached_issues
        SET
            ai_priority = $2,
            ai_priority_score = $3,
            ai_priority_confidence = $4,
            ai_demand_signal = $5,
            ai_summary = $6,
            ai_blockers = $7,
            ai_suggested_labels = $8,
            ai_sentiment = $9,
            ai_analyzed_at = NOW(),
            ai_analysis_version = 1
        WHERE id = $1
        "#,
        issue_id,
        analysis.priority,
        analysis.priority_score,
        analysis.confidence,
        analysis.demand_signal,
        analysis.summary,
        serde_json::to_value(&analysis.blockers)?,
        serde_json::to_value(&analysis.suggested_labels)?,
        analysis.sentiment
    )
    .execute(db_pool)
    .await?;

    info!("Analysis complete for issue {}", issue.issue_number);

    Ok(())
}
