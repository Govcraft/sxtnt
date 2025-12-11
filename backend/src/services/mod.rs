//! External service integrations

pub mod github;
pub mod ai;

pub use github::GitHubService;
pub use ai::AIService;
