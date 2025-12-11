//! Living summary model

use chrono::{DateTime, Utc};
use serde::{Deserialize, Serialize};
use serde_json::Value as JsonValue;

/// Living summary from database
#[derive(Debug, Clone, Serialize, Deserialize, sqlx::FromRow)]
pub struct LivingSummary {
    pub id: i64,
    pub issue_id: i64,
    pub current_state: String,
    pub blockers: JsonValue,
    pub key_decisions: JsonValue,
    pub next_steps: JsonValue,
    pub confidence: Option<i32>,
    pub comment_count_at_generation: Option<i32>,
    pub generated_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// Key decision with optional comment reference
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeyDecision {
    pub text: String,
    pub comment_number: Option<i32>,
}

/// Living summary info returned to API consumers
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LivingSummaryInfo {
    pub issue_id: i64,
    pub current_state: String,
    pub blockers: Vec<String>,
    pub key_decisions: Vec<KeyDecision>,
    pub next_steps: Vec<String>,
    pub confidence: Option<i32>,
    pub generated_at: DateTime<Utc>,
}

impl From<LivingSummary> for LivingSummaryInfo {
    fn from(summary: LivingSummary) -> Self {
        let blockers: Vec<String> = serde_json::from_value(summary.blockers.clone())
            .unwrap_or_default();
        let key_decisions: Vec<KeyDecision> = serde_json::from_value(summary.key_decisions.clone())
            .unwrap_or_default();
        let next_steps: Vec<String> = serde_json::from_value(summary.next_steps.clone())
            .unwrap_or_default();

        Self {
            issue_id: summary.issue_id,
            current_state: summary.current_state,
            blockers,
            key_decisions,
            next_steps,
            confidence: summary.confidence,
            generated_at: summary.generated_at,
        }
    }
}
