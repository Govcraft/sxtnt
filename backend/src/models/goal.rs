//! Roadmap goal model

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};

/// Goal status enum
#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum GoalStatus {
    Planned,
    InProgress,
    Completed,
    Deferred,
}

impl GoalStatus {
    pub fn as_str(&self) -> &'static str {
        match self {
            GoalStatus::Planned => "planned",
            GoalStatus::InProgress => "in_progress",
            GoalStatus::Completed => "completed",
            GoalStatus::Deferred => "deferred",
        }
    }

    pub fn from_str(s: &str) -> Option<Self> {
        match s {
            "planned" => Some(GoalStatus::Planned),
            "in_progress" => Some(GoalStatus::InProgress),
            "completed" => Some(GoalStatus::Completed),
            "deferred" => Some(GoalStatus::Deferred),
            _ => None,
        }
    }
}

impl Default for GoalStatus {
    fn default() -> Self {
        GoalStatus::Planned
    }
}

/// Roadmap goal from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct RoadmapGoal {
    pub id: i64,
    pub repo_id: i64,
    pub title: String,
    pub description: Option<String>,
    pub status: String,
    pub target_release: Option<String>,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// Goal info returned to API consumers
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GoalInfo {
    pub id: i64,
    pub title: String,
    pub description: Option<String>,
    pub status: String,
    pub target_release: Option<String>,
    pub linked_issue_count: i32,
    pub linked_pr_count: i32,
    pub progress: i32,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// Goal with progress computed from linked issues
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GoalWithProgress {
    pub id: i64,
    pub title: String,
    pub description: Option<String>,
    pub status: String,
    pub target_release: Option<String>,
    pub linked_issue_count: i32,
    pub closed_issue_count: i32,
    pub progress: i32,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

impl From<RoadmapGoal> for GoalInfo {
    fn from(goal: RoadmapGoal) -> Self {
        Self {
            id: goal.id,
            title: goal.title,
            description: goal.description,
            status: goal.status,
            target_release: goal.target_release,
            linked_issue_count: 0,
            linked_pr_count: 0,
            progress: 0,
            created_at: goal.created_at,
            updated_at: goal.updated_at,
        }
    }
}

/// Request to create a new goal
#[derive(Debug, Clone, Deserialize)]
pub struct CreateGoalRequest {
    pub title: String,
    pub description: Option<String>,
    pub status: Option<String>,
    pub target_release: Option<String>,
}

/// Request to update a goal
#[derive(Debug, Clone, Deserialize)]
pub struct UpdateGoalRequest {
    pub title: Option<String>,
    pub description: Option<String>,
    pub status: Option<String>,
    pub target_release: Option<String>,
}

/// Request to link issues to a goal
#[derive(Debug, Clone, Deserialize)]
pub struct LinkIssuesRequest {
    pub issue_ids: Vec<i64>,
}

/// Goal-issue link from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct GoalIssue {
    pub id: i64,
    pub goal_id: i64,
    pub issue_id: i64,
    pub linked_at: DateTime<Utc>,
}
