//! Background workers for async processing

pub mod github_sync;
pub mod ai_analysis;

pub use github_sync::{run_github_sync, sync_repo_by_id};
pub use ai_analysis::{run_ai_analysis, analyze_issue_by_id};
