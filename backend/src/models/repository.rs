//! Repository model

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

/// User repository selection from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct UserRepository {
    pub id: i64,
    pub user_id: i64,
    pub github_repo_id: i64,
    pub owner: String,
    pub name: String,
    pub full_name: String,
    pub is_active: bool,
    pub last_synced_at: Option<DateTime<Utc>>,
    pub sync_status: Option<String>,
    pub sync_error: Option<String>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// Repository info returned to API consumers
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct RepositoryInfo {
    pub id: i64,
    pub github_repo_id: i64,
    pub owner: String,
    pub name: String,
    pub full_name: String,
    pub is_active: bool,
    pub last_synced_at: Option<DateTime<Utc>>,
    pub sync_status: Option<String>,
}

impl From<UserRepository> for RepositoryInfo {
    fn from(repo: UserRepository) -> Self {
        Self {
            id: repo.id,
            github_repo_id: repo.github_repo_id,
            owner: repo.owner,
            name: repo.name,
            full_name: repo.full_name,
            is_active: repo.is_active,
            last_synced_at: repo.last_synced_at,
            sync_status: repo.sync_status,
        }
    }
}

/// Request to add a repository
#[derive(Debug, Deserialize)]
pub struct AddRepositoryRequest {
    pub github_repo_id: i64,
    pub owner: String,
    pub name: String,
}
