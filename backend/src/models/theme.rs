//! Theme model

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value as JsonValue;

/// Detected theme from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct DetectedTheme {
    pub id: i64,
    pub repo_id: i64,
    pub theme_id: String,
    pub name: String,
    pub description: Option<String>,
    pub keywords: JsonValue,
    pub issue_count: Option<i32>,
    pub trend: Option<String>,
    pub confidence: Option<i32>,
    pub detected_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// Theme info returned to API consumers
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ThemeInfo {
    pub id: i64,
    pub theme_id: String,
    pub name: String,
    pub description: Option<String>,
    pub keywords: Vec<String>,
    pub issue_count: i32,
    pub trend: Option<String>,
    pub confidence: Option<i32>,
}

impl From<DetectedTheme> for ThemeInfo {
    fn from(theme: DetectedTheme) -> Self {
        let keywords: Vec<String> = serde_json::from_value(theme.keywords.clone())
            .unwrap_or_default();

        Self {
            id: theme.id,
            theme_id: theme.theme_id,
            name: theme.name,
            description: theme.description,
            keywords,
            issue_count: theme.issue_count.unwrap_or(0),
            trend: theme.trend,
            confidence: theme.confidence,
        }
    }
}

/// Theme with associated issues
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ThemeDetail {
    #[serde(flatten)]
    pub info: ThemeInfo,
    pub issue_ids: Vec<i64>,
}
