//! GitHub sync background worker

use anyhow::{Context, Result};
use chrono::{DateTime, Utc};
use sqlx::PgPool;
use tracing::{error, info, warn};

use crate::services::github::{GitHubService, GitHubIssue};

/// Run a single GitHub sync cycle for all pending repositories
pub async fn run_github_sync(db_pool: &PgPool) -> Result<()> {
    // Get repos that need syncing (pending status or stale)
    // Exclude failed repos - they need manual intervention (token refresh) before retrying
    let repos = sqlx::query!(
        r#"
        SELECT
            ur.id,
            ur.user_id,
            ur.owner,
            ur.name,
            ur.full_name,
            ur.last_synced_at,
            u.access_token_encrypted
        FROM user_repositories ur
        JOIN users u ON ur.user_id = u.id
        WHERE ur.is_active = true
          AND ur.sync_status != 'failed'
          AND (
              ur.sync_status = 'pending'
              OR ur.last_synced_at IS NULL
              OR ur.last_synced_at < NOW() - INTERVAL '5 minutes'
          )
        ORDER BY ur.last_synced_at NULLS FIRST
        LIMIT 10
        "#
    )
    .fetch_all(db_pool)
    .await
    .context("Failed to fetch repos to sync")?;

    if repos.is_empty() {
        return Ok(());
    }

    info!("Syncing {} repositories", repos.len());

    for repo in repos {
        let access_token = match &repo.access_token_encrypted {
            Some(token) => token.clone(),
            None => {
                warn!("No access token for user {}, marking repo {} as failed", repo.user_id, repo.full_name);
                // Mark as failed so we don't keep retrying
                let _ = sqlx::query!(
                    r#"
                    UPDATE user_repositories
                    SET sync_status = 'failed', sync_error = 'No access token configured', updated_at = NOW()
                    WHERE id = $1
                    "#,
                    repo.id
                )
                .execute(db_pool)
                .await;
                continue;
            }
        };

        if let Err(e) = sync_repo(
            db_pool,
            repo.id,
            &repo.owner,
            &repo.name,
            &access_token,
            repo.last_synced_at,
        ).await {
            error!("Failed to sync repo {}: {}", repo.full_name, e);

            // Mark as failed
            let _ = sqlx::query!(
                r#"
                UPDATE user_repositories
                SET sync_status = 'failed', sync_error = $2, updated_at = NOW()
                WHERE id = $1
                "#,
                repo.id,
                e.to_string()
            )
            .execute(db_pool)
            .await;
        }
    }

    Ok(())
}

/// Sync a single repository by ID (for on-demand sync)
pub async fn sync_repo_by_id(db_pool: &PgPool, repo_id: i64) -> Result<()> {
    let repo = sqlx::query!(
        r#"
        SELECT
            ur.id,
            ur.user_id,
            ur.owner,
            ur.name,
            ur.full_name,
            ur.last_synced_at,
            u.access_token_encrypted
        FROM user_repositories ur
        JOIN users u ON ur.user_id = u.id
        WHERE ur.id = $1
        "#,
        repo_id
    )
    .fetch_optional(db_pool)
    .await
    .context("Failed to fetch repo")?
    .ok_or_else(|| anyhow::anyhow!("Repository not found"))?;

    let access_token = match repo.access_token_encrypted {
        Some(token) => token,
        None => {
            // Mark as failed so periodic sync doesn't keep retrying
            let _ = sqlx::query!(
                r#"
                UPDATE user_repositories
                SET sync_status = 'failed', sync_error = 'No access token configured', updated_at = NOW()
                WHERE id = $1
                "#,
                repo_id
            )
            .execute(db_pool)
            .await;
            return Err(anyhow::anyhow!("No access token for user"));
        }
    };

    let result = sync_repo(
        db_pool,
        repo.id,
        &repo.owner,
        &repo.name,
        &access_token,
        repo.last_synced_at,
    ).await;

    // If sync failed, mark as failed
    if let Err(ref e) = result {
        let _ = sqlx::query!(
            r#"
            UPDATE user_repositories
            SET sync_status = 'failed', sync_error = $2, updated_at = NOW()
            WHERE id = $1
            "#,
            repo_id,
            e.to_string()
        )
        .execute(db_pool)
        .await;
    }

    result
}

/// Sync a single repository
///
/// If `last_synced_at` is provided, performs incremental sync fetching only
/// issues updated since that time. Otherwise performs a full sync.
async fn sync_repo(
    db_pool: &PgPool,
    repo_id: i64,
    owner: &str,
    name: &str,
    access_token: &str,
    last_synced_at: Option<DateTime<Utc>>,
) -> Result<()> {
    let sync_type = if last_synced_at.is_some() { "incremental" } else { "full" };
    info!("Syncing repository {}/{} ({})", owner, name, sync_type);

    // Mark as syncing
    sqlx::query!(
        r#"
        UPDATE user_repositories
        SET sync_status = 'syncing', sync_error = NULL, updated_at = NOW()
        WHERE id = $1
        "#,
        repo_id
    )
    .execute(db_pool)
    .await?;

    // Fetch issues from GitHub (incremental if we have a last sync time)
    let github = GitHubService::new(access_token)?;
    let issues = github.get_repository_issues(owner, name, Some("all"), Some(100), last_synced_at).await?;

    info!("Fetched {} issues for {}/{}", issues.len(), owner, name);

    // Upsert issues into database
    for issue in &issues {
        upsert_issue(db_pool, repo_id, issue).await?;
    }

    // Mark as completed
    sqlx::query!(
        r#"
        UPDATE user_repositories
        SET sync_status = 'completed', last_synced_at = NOW(), sync_error = NULL, updated_at = NOW()
        WHERE id = $1
        "#,
        repo_id
    )
    .execute(db_pool)
    .await?;

    info!("Completed {} sync for {}/{}", sync_type, owner, name);

    Ok(())
}

/// Upsert a single issue into the database
async fn upsert_issue(db_pool: &PgPool, repo_id: i64, issue: &GitHubIssue) -> Result<()> {
    let labels: Vec<String> = issue.labels.iter().map(|l| l.name.clone()).collect();
    let assignees: Vec<String> = issue.assignees.iter().map(|a| a.login.clone()).collect();

    sqlx::query!(
        r#"
        INSERT INTO cached_issues (
            repo_id, github_issue_id, issue_number, title, body, state,
            author_username, author_avatar_url, labels, assignees,
            reactions_total, reactions_plus_one, reactions_minus_one, reactions_heart,
            comment_count, github_created_at, github_updated_at, html_url, synced_at
        )
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, NOW())
        ON CONFLICT (repo_id, github_issue_id) DO UPDATE
        SET
            title = EXCLUDED.title,
            body = EXCLUDED.body,
            state = EXCLUDED.state,
            labels = EXCLUDED.labels,
            assignees = EXCLUDED.assignees,
            reactions_total = EXCLUDED.reactions_total,
            reactions_plus_one = EXCLUDED.reactions_plus_one,
            reactions_minus_one = EXCLUDED.reactions_minus_one,
            reactions_heart = EXCLUDED.reactions_heart,
            comment_count = EXCLUDED.comment_count,
            github_updated_at = EXCLUDED.github_updated_at,
            synced_at = NOW()
        "#,
        repo_id,
        issue.id,
        issue.number,
        issue.title,
        issue.body,
        issue.state,
        issue.user.login,
        issue.user.avatar_url,
        serde_json::to_value(&labels)?,
        serde_json::to_value(&assignees)?,
        issue.reactions.total_count,
        issue.reactions.plus_one,
        issue.reactions.minus_one,
        issue.reactions.heart,
        issue.comments,
        issue.created_at,
        issue.updated_at,
        issue.html_url
    )
    .execute(db_pool)
    .await?;

    Ok(())
}
