//! GitHub API client service

use anyhow::{Context, Result};
use chrono::{DateTime, Utc};
use reqwest::{Client, header};
use serde::{Deserialize, Serialize};

/// GitHub API service
#[derive(Clone)]
pub struct GitHubService {
    client: Client,
    base_url: String,
}

impl GitHubService {
    /// Create a new GitHub service with the given access token
    pub fn new(access_token: &str) -> Result<Self> {
        let mut headers = header::HeaderMap::new();
        headers.insert(
            header::AUTHORIZATION,
            header::HeaderValue::from_str(&format!("Bearer {}", access_token))
                .context("Invalid access token")?,
        );
        headers.insert(
            header::ACCEPT,
            header::HeaderValue::from_static("application/vnd.github+json"),
        );
        headers.insert(
            "X-GitHub-Api-Version",
            header::HeaderValue::from_static("2022-11-28"),
        );
        headers.insert(
            header::USER_AGENT,
            header::HeaderValue::from_static("sxtnt-backend/0.1.0"),
        );

        let client = Client::builder()
            .default_headers(headers)
            .build()
            .context("Failed to create HTTP client")?;

        Ok(Self {
            client,
            base_url: "https://api.github.com".to_string(),
        })
    }

    /// Fetch issues for a repository
    ///
    /// If `since` is provided, only issues updated after that timestamp are returned.
    /// This enables incremental sync to reduce API calls and data transfer.
    pub async fn get_repository_issues(
        &self,
        owner: &str,
        repo: &str,
        state: Option<&str>,
        per_page: Option<u32>,
        since: Option<DateTime<Utc>>,
    ) -> Result<Vec<GitHubIssue>> {
        let state = state.unwrap_or("open");
        let per_page = per_page.unwrap_or(100);

        let mut url = format!(
            "{}/repos/{}/{}/issues?state={}&per_page={}&sort=updated&direction=desc",
            self.base_url, owner, repo, state, per_page
        );

        // Add since parameter for incremental sync
        // GitHub requires ISO 8601 format without microseconds: YYYY-MM-DDTHH:MM:SSZ
        if let Some(since_time) = since {
            url.push_str(&format!("&since={}", since_time.format("%Y-%m-%dT%H:%M:%SZ")));
        }

        let response = self
            .client
            .get(&url)
            .send()
            .await
            .context("Failed to fetch issues")?;

        if !response.status().is_success() {
            let status = response.status();
            let body = response.text().await.unwrap_or_default();
            anyhow::bail!("GitHub API error {}: {}", status, body);
        }

        let issues: Vec<GitHubIssue> = response
            .json()
            .await
            .context("Failed to parse issues response")?;

        // Filter out pull requests (GitHub includes PRs in issues endpoint)
        Ok(issues.into_iter().filter(|i| i.pull_request.is_none()).collect())
    }

    /// Fetch user's repositories
    pub async fn get_user_repositories(&self) -> Result<Vec<GitHubRepository>> {
        let url = format!(
            "{}/user/repos?visibility=all&per_page=100&sort=updated",
            self.base_url
        );

        let response = self
            .client
            .get(&url)
            .send()
            .await
            .context("Failed to fetch repositories")?;

        if !response.status().is_success() {
            let status = response.status();
            let body = response.text().await.unwrap_or_default();
            anyhow::bail!("GitHub API error {}: {}", status, body);
        }

        let repos: Vec<GitHubRepository> = response
            .json()
            .await
            .context("Failed to parse repositories response")?;

        // Filter to only repos with issues enabled
        Ok(repos.into_iter().filter(|r| r.has_issues).collect())
    }
}

/// GitHub issue from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubIssue {
    pub id: i64,
    pub number: i32,
    pub title: String,
    pub body: Option<String>,
    pub state: String,
    pub user: GitHubUser,
    pub labels: Vec<GitHubLabel>,
    pub assignees: Vec<GitHubUser>,
    pub reactions: GitHubReactions,
    pub comments: i32,
    pub html_url: String,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
    pub pull_request: Option<serde_json::Value>,
}

/// GitHub comment from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubComment {
    pub id: i64,
    pub user: GitHubUser,
    pub body: String,
    pub created_at: DateTime<Utc>,
    pub updated_at: DateTime<Utc>,
}

/// GitHub user from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubUser {
    pub id: i64,
    pub login: String,
    pub avatar_url: Option<String>,
}

/// GitHub label from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubLabel {
    pub id: i64,
    pub name: String,
    pub color: String,
}

/// GitHub reactions from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubReactions {
    pub total_count: i32,
    #[serde(rename = "+1")]
    pub plus_one: i32,
    #[serde(rename = "-1")]
    pub minus_one: i32,
    pub heart: i32,
    pub hooray: i32,
    pub laugh: i32,
    pub confused: i32,
    pub rocket: i32,
    pub eyes: i32,
}

/// GitHub repository from API
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct GitHubRepository {
    pub id: i64,
    pub name: String,
    pub full_name: String,
    pub owner: GitHubUser,
    pub has_issues: bool,
    pub open_issues_count: i32,
}
