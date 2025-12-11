-- Cached issues with AI analysis results
CREATE TABLE cached_issues (
    id BIGSERIAL PRIMARY KEY,
    repo_id BIGINT NOT NULL REFERENCES user_repositories(id) ON DELETE CASCADE,
    github_issue_id BIGINT NOT NULL,
    issue_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    body TEXT,
    state VARCHAR(50) NOT NULL,  -- open, closed
    author_username VARCHAR(255),
    author_avatar_url TEXT,
    labels JSONB DEFAULT '[]'::jsonb,
    assignees JSONB DEFAULT '[]'::jsonb,
    reactions_total INTEGER DEFAULT 0,
    reactions_plus_one INTEGER DEFAULT 0,
    reactions_minus_one INTEGER DEFAULT 0,
    reactions_heart INTEGER DEFAULT 0,
    comment_count INTEGER DEFAULT 0,
    github_created_at TIMESTAMPTZ NOT NULL,
    github_updated_at TIMESTAMPTZ NOT NULL,
    html_url TEXT NOT NULL,

    -- AI Analysis fields
    ai_priority VARCHAR(20),  -- critical, high, medium, low
    ai_priority_score INTEGER,  -- 0-100
    ai_priority_confidence INTEGER,  -- 0-100
    ai_demand_signal VARCHAR(20),  -- high, medium, low
    ai_summary TEXT,
    ai_blockers JSONB DEFAULT '[]'::jsonb,
    ai_suggested_labels JSONB DEFAULT '[]'::jsonb,
    ai_sentiment VARCHAR(20),  -- positive, neutral, negative, frustrated
    ai_analyzed_at TIMESTAMPTZ,
    ai_analysis_version INTEGER DEFAULT 1,

    -- Sync tracking
    synced_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE(repo_id, github_issue_id)
);

CREATE INDEX idx_issues_repo ON cached_issues(repo_id, state);
CREATE INDEX idx_issues_repo_number ON cached_issues(repo_id, issue_number);
CREATE INDEX idx_issues_synced ON cached_issues(synced_at);
CREATE INDEX idx_issues_needs_analysis ON cached_issues(ai_analyzed_at) WHERE ai_analyzed_at IS NULL;
CREATE INDEX idx_issues_priority ON cached_issues(ai_priority) WHERE ai_priority IS NOT NULL;
CREATE INDEX idx_issues_github_updated ON cached_issues(github_updated_at);
