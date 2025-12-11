//! Issue model

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value as JsonValue;

/// Cached issue from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct CachedIssue {
    pub id: i64,
    pub repo_id: i64,
    pub github_issue_id: i64,
    pub issue_number: i32,
    pub title: String,
    pub body: Option<String>,
    pub state: String,
    pub author_username: Option<String>,
    pub author_avatar_url: Option<String>,
    pub labels: Option<JsonValue>,
    pub assignees: Option<JsonValue>,
    pub reactions_total: Option<i32>,
    pub reactions_plus_one: Option<i32>,
    pub reactions_minus_one: Option<i32>,
    pub reactions_heart: Option<i32>,
    pub comment_count: Option<i32>,
    pub github_created_at: DateTime<Utc>,
    pub github_updated_at: DateTime<Utc>,
    pub html_url: String,

    // AI Analysis fields
    pub ai_priority: Option<String>,
    pub ai_priority_score: Option<i32>,
    pub ai_priority_confidence: Option<i32>,
    pub ai_demand_signal: Option<String>,
    pub ai_summary: Option<String>,
    pub ai_blockers: Option<JsonValue>,
    pub ai_suggested_labels: Option<JsonValue>,
    pub ai_sentiment: Option<String>,
    pub ai_analyzed_at: Option<DateTime<Utc>>,
    pub ai_analysis_version: Option<i32>,

    pub synced_at: DateTime<Utc>,
}

/// Issue info row - matches database query results exactly
#[derive(Debug, Clone, sqlx::FromRow)]
pub struct IssueInfoRow {
    pub id: i64,
    pub issue_number: i32,
    pub title: String,
    pub body: Option<String>,
    pub state: String,
    pub author_username: Option<String>,
    pub author_avatar_url: Option<String>,
    pub labels: Option<JsonValue>,
    pub assignees: Option<JsonValue>,
    pub reactions_total: i32,
    pub comment_count: i32,
    pub github_created_at: DateTime<Utc>,
    pub github_updated_at: DateTime<Utc>,
    pub html_url: String,
    pub ai_priority: Option<String>,
    pub ai_priority_score: Option<i32>,
    pub ai_demand_signal: Option<String>,
    pub ai_summary: Option<String>,
    pub ai_analyzed_at: Option<DateTime<Utc>>,
}

/// Issue info returned to API consumers
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IssueInfo {
    pub id: i64,
    pub issue_number: i32,
    pub title: String,
    pub body: Option<String>,
    pub state: String,
    pub author_username: Option<String>,
    pub author_avatar_url: Option<String>,
    pub labels: Vec<String>,
    pub assignees: Vec<String>,
    pub reactions_total: i32,
    pub comment_count: i32,
    pub github_created_at: DateTime<Utc>,
    pub github_updated_at: DateTime<Utc>,
    pub html_url: String,

    // AI Analysis
    pub ai_priority: Option<String>,
    pub ai_priority_score: Option<i32>,
    pub ai_demand_signal: Option<String>,
    pub ai_summary: Option<String>,
    pub ai_analyzed_at: Option<DateTime<Utc>>,
}

impl From<IssueInfoRow> for IssueInfo {
    fn from(row: IssueInfoRow) -> Self {
        let labels: Vec<String> = row.labels
            .and_then(|v| serde_json::from_value(v).ok())
            .unwrap_or_default();
        let assignees: Vec<String> = row.assignees
            .and_then(|v| serde_json::from_value(v).ok())
            .unwrap_or_default();

        Self {
            id: row.id,
            issue_number: row.issue_number,
            title: row.title,
            body: row.body,
            state: row.state,
            author_username: row.author_username,
            author_avatar_url: row.author_avatar_url,
            labels,
            assignees,
            reactions_total: row.reactions_total,
            comment_count: row.comment_count,
            github_created_at: row.github_created_at,
            github_updated_at: row.github_updated_at,
            html_url: row.html_url,
            ai_priority: row.ai_priority,
            ai_priority_score: row.ai_priority_score,
            ai_demand_signal: row.ai_demand_signal,
            ai_summary: row.ai_summary,
            ai_analyzed_at: row.ai_analyzed_at,
        }
    }
}

impl From<CachedIssue> for IssueInfo {
    fn from(issue: CachedIssue) -> Self {
        let labels: Vec<String> = issue.labels
            .and_then(|v| serde_json::from_value(v).ok())
            .unwrap_or_default();
        let assignees: Vec<String> = issue.assignees
            .and_then(|v| serde_json::from_value(v).ok())
            .unwrap_or_default();

        Self {
            id: issue.id,
            issue_number: issue.issue_number,
            title: issue.title,
            body: issue.body,
            state: issue.state,
            author_username: issue.author_username,
            author_avatar_url: issue.author_avatar_url,
            labels,
            assignees,
            reactions_total: issue.reactions_total.unwrap_or(0),
            comment_count: issue.comment_count.unwrap_or(0),
            github_created_at: issue.github_created_at,
            github_updated_at: issue.github_updated_at,
            html_url: issue.html_url,
            ai_priority: issue.ai_priority,
            ai_priority_score: issue.ai_priority_score,
            ai_demand_signal: issue.ai_demand_signal,
            ai_summary: issue.ai_summary,
            ai_analyzed_at: issue.ai_analyzed_at,
        }
    }
}

/// Detailed issue with full AI analysis
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IssueDetail {
    #[serde(flatten)]
    pub info: IssueInfo,
    pub ai_priority_confidence: Option<i32>,
    pub ai_blockers: Vec<String>,
    pub ai_suggested_labels: Vec<String>,
    pub ai_sentiment: Option<String>,
}

impl From<CachedIssue> for IssueDetail {
    fn from(issue: CachedIssue) -> Self {
        let ai_blockers: Vec<String> = issue
            .ai_blockers
            .as_ref()
            .and_then(|v| serde_json::from_value(v.clone()).ok())
            .unwrap_or_default();
        let ai_suggested_labels: Vec<String> = issue
            .ai_suggested_labels
            .as_ref()
            .and_then(|v| serde_json::from_value(v.clone()).ok())
            .unwrap_or_default();
        let ai_priority_confidence = issue.ai_priority_confidence;
        let ai_sentiment = issue.ai_sentiment.clone();

        Self {
            info: IssueInfo::from(issue),
            ai_priority_confidence,
            ai_blockers,
            ai_suggested_labels,
            ai_sentiment,
        }
    }
}
