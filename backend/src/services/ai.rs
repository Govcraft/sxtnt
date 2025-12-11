//! AI analysis service using OpenAI

use anyhow::{Context, Result};
use async_openai::{
    config::OpenAIConfig,
    types::{
        ChatCompletionRequestMessage, ChatCompletionRequestSystemMessageArgs,
        ChatCompletionRequestUserMessageArgs, CreateChatCompletionRequestArgs,
        ResponseFormat,
    },
    Client,
};
use serde::{Deserialize, Serialize};

use crate::services::github::{GitHubIssue, GitHubComment};

/// AI analysis service
#[derive(Clone)]
pub struct AIService {
    client: Client<OpenAIConfig>,
    model: String,
}

impl AIService {
    /// Create a new AI service
    pub fn new(api_key: &str) -> Self {
        let config = OpenAIConfig::new().with_api_key(api_key);
        let client = Client::with_config(config);

        Self {
            client,
            model: "gpt-4o-mini".to_string(),
        }
    }

    /// Analyze a single issue
    pub async fn analyze_issue(&self, issue: &GitHubIssue) -> Result<IssueAnalysis> {
        let system_prompt = r#"You are an AI assistant helping open source maintainers triage GitHub issues.
Analyze the provided issue and return a JSON response with the following structure:

{
  "priority": "critical" | "high" | "medium" | "low",
  "priority_score": number (0-100),
  "confidence": number (0-100),
  "demand_signal": "high" | "medium" | "low",
  "summary": "A concise 1-2 sentence summary of the issue",
  "blockers": ["Array of identified blockers or missing information"],
  "suggested_labels": ["Array of suggested labels based on content"],
  "sentiment": "positive" | "neutral" | "negative" | "frustrated"
}

Priority Guidelines:
- critical: Security vulnerabilities, data loss, complete feature breakage affecting many users
- high: Significant bugs, performance issues, or highly requested features with strong community demand
- medium: Standard bugs, feature requests with moderate demand, or improvements
- low: Minor issues, nice-to-haves, or low-impact changes

Demand Signal Guidelines:
- high: Many reactions (10+), multiple commenters, enterprise users mentioned, or urgent language
- medium: Some reactions (3-10), a few engaged commenters
- low: Few or no reactions, single commenter

Be objective and base your analysis on the actual content, reactions, and context provided."#;

        let user_content = format!(
            r#"Title: {}

Body:
{}

Metadata:
- Created: {}
- Comments: {}
- Reactions: {} total (+1: {}, -1: {}, heart: {})
- Labels: {}
- State: {}"#,
            issue.title,
            issue.body.as_deref().unwrap_or("No description provided."),
            issue.created_at,
            issue.comments,
            issue.reactions.total_count,
            issue.reactions.plus_one,
            issue.reactions.minus_one,
            issue.reactions.heart,
            issue.labels.iter().map(|l| l.name.as_str()).collect::<Vec<_>>().join(", "),
            issue.state,
        );

        let messages = vec![
            ChatCompletionRequestMessage::System(
                ChatCompletionRequestSystemMessageArgs::default()
                    .content(system_prompt)
                    .build()?,
            ),
            ChatCompletionRequestMessage::User(
                ChatCompletionRequestUserMessageArgs::default()
                    .content(user_content)
                    .build()?,
            ),
        ];

        let request = CreateChatCompletionRequestArgs::default()
            .model(&self.model)
            .messages(messages)
            .response_format(ResponseFormat::JsonObject)
            .temperature(0.3)
            .build()?;

        let response = self
            .client
            .chat()
            .create(request)
            .await
            .context("Failed to call OpenAI API")?;

        let content = response
            .choices
            .first()
            .and_then(|c| c.message.content.as_ref())
            .context("No response content from OpenAI")?;

        let analysis: IssueAnalysis = serde_json::from_str(content)
            .context("Failed to parse AI analysis response")?;

        Ok(analysis)
    }

    /// Generate a living summary for an issue with comments
    pub async fn generate_living_summary(
        &self,
        issue: &GitHubIssue,
        comments: &[GitHubComment],
    ) -> Result<LivingSummaryResult> {
        let system_prompt = r#"You are an AI assistant helping open source maintainers understand the current state of GitHub issues.
Generate a living summary of the issue based on the original issue and its comments.

Return a JSON response with the following structure:

{
  "current_state": "A paragraph describing the current state of this issue - what's been tried, what's working, what's not",
  "blockers": ["Array of things blocking progress on this issue"],
  "key_decisions": [{"text": "Description of key decision made", "comment_number": number}],
  "next_steps": ["Array of suggested next steps to move this issue forward"],
  "confidence": number (0-100, how confident you are in this summary based on available information)
}

Focus on being helpful to a maintainer who needs to quickly understand:
1. What is this issue about?
2. What has been tried/discussed?
3. What's blocking progress?
4. What should happen next?"#;

        let comments_text = comments
            .iter()
            .take(20) // Limit to 20 most recent
            .enumerate()
            .map(|(i, c)| format!("Comment #{} by @{} ({}):\n{}", i + 1, c.user.login, c.created_at, c.body))
            .collect::<Vec<_>>()
            .join("\n\n---\n\n");

        let user_content = format!(
            r#"Issue Title: {}

Issue Body:
{}

Issue Metadata:
- Created: {}
- State: {}
- Labels: {}
- Total Comments: {}

Comments ({} of {}):
{}"#,
            issue.title,
            issue.body.as_deref().unwrap_or("No description provided."),
            issue.created_at,
            issue.state,
            issue.labels.iter().map(|l| l.name.as_str()).collect::<Vec<_>>().join(", "),
            issue.comments,
            comments.len().min(20),
            comments.len(),
            if comments_text.is_empty() { "No comments yet.".to_string() } else { comments_text },
        );

        let messages = vec![
            ChatCompletionRequestMessage::System(
                ChatCompletionRequestSystemMessageArgs::default()
                    .content(system_prompt)
                    .build()?,
            ),
            ChatCompletionRequestMessage::User(
                ChatCompletionRequestUserMessageArgs::default()
                    .content(user_content)
                    .build()?,
            ),
        ];

        let request = CreateChatCompletionRequestArgs::default()
            .model(&self.model)
            .messages(messages)
            .response_format(ResponseFormat::JsonObject)
            .temperature(0.3)
            .build()?;

        let response = self
            .client
            .chat()
            .create(request)
            .await
            .context("Failed to call OpenAI API")?;

        let content = response
            .choices
            .first()
            .and_then(|c| c.message.content.as_ref())
            .context("No response content from OpenAI")?;

        let summary: LivingSummaryResult = serde_json::from_str(content)
            .context("Failed to parse living summary response")?;

        Ok(summary)
    }

    /// Detect themes across multiple issues
    pub async fn detect_themes(&self, issues: &[GitHubIssue]) -> Result<Vec<DetectedThemeResult>> {
        if issues.is_empty() {
            return Ok(Vec::new());
        }

        let system_prompt = r#"You are an AI assistant helping open source maintainers identify themes and patterns across GitHub issues.
Analyze the provided issues and identify common themes, patterns, or categories.

Return a JSON response with the following structure:

{
  "themes": [
    {
      "id": "unique-theme-id",
      "name": "Theme Name",
      "description": "Description of what this theme represents",
      "keywords": ["keyword1", "keyword2"],
      "issue_numbers": [1, 2, 3],
      "trend": "rising" | "stable" | "declining",
      "confidence": number (0-100)
    }
  ]
}

Guidelines:
- Identify 3-8 meaningful themes based on the issues
- Group related issues together
- Assign descriptive, actionable theme names
- Include relevant keywords for each theme
- An issue can belong to multiple themes
- "rising" trend if the theme has recent activity
- "stable" trend if activity is consistent
- "declining" trend if activity is decreasing"#;

        let issues_text = issues
            .iter()
            .take(50) // Limit to 50 issues
            .map(|i| format!(
                "Issue #{}: {}\nLabels: {}\nReactions: {}\n{}",
                i.number,
                i.title,
                i.labels.iter().map(|l| l.name.as_str()).collect::<Vec<_>>().join(", "),
                i.reactions.total_count,
                i.body.as_deref().unwrap_or("").chars().take(200).collect::<String>()
            ))
            .collect::<Vec<_>>()
            .join("\n\n---\n\n");

        let user_content = format!(
            "Analyze the following {} issues and identify common themes:\n\n{}",
            issues.len().min(50),
            issues_text
        );

        let messages = vec![
            ChatCompletionRequestMessage::System(
                ChatCompletionRequestSystemMessageArgs::default()
                    .content(system_prompt)
                    .build()?,
            ),
            ChatCompletionRequestMessage::User(
                ChatCompletionRequestUserMessageArgs::default()
                    .content(user_content)
                    .build()?,
            ),
        ];

        let request = CreateChatCompletionRequestArgs::default()
            .model(&self.model)
            .messages(messages)
            .response_format(ResponseFormat::JsonObject)
            .temperature(0.3)
            .build()?;

        let response = self
            .client
            .chat()
            .create(request)
            .await
            .context("Failed to call OpenAI API")?;

        let content = response
            .choices
            .first()
            .and_then(|c| c.message.content.as_ref())
            .context("No response content from OpenAI")?;

        let result: ThemesResponse = serde_json::from_str(content)
            .context("Failed to parse themes response")?;

        Ok(result.themes)
    }
}

/// Issue analysis result from AI
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct IssueAnalysis {
    pub priority: String,
    pub priority_score: i32,
    pub confidence: i32,
    pub demand_signal: String,
    pub summary: String,
    pub blockers: Vec<String>,
    pub suggested_labels: Vec<String>,
    pub sentiment: String,
}

/// Living summary result from AI
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct LivingSummaryResult {
    pub current_state: String,
    pub blockers: Vec<String>,
    pub key_decisions: Vec<KeyDecisionResult>,
    pub next_steps: Vec<String>,
    pub confidence: i32,
}

/// Key decision from AI
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct KeyDecisionResult {
    pub text: String,
    pub comment_number: Option<i32>,
}

/// Themes response wrapper
#[derive(Debug, Clone, Deserialize)]
struct ThemesResponse {
    themes: Vec<DetectedThemeResult>,
}

/// Detected theme result from AI
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct DetectedThemeResult {
    pub id: String,
    pub name: String,
    pub description: String,
    pub keywords: Vec<String>,
    pub issue_numbers: Vec<i32>,
    pub trend: String,
    pub confidence: i32,
}
