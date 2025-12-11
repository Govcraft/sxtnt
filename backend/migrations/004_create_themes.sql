-- Detected themes across issues (AI-generated patterns)
CREATE TABLE detected_themes (
    id BIGSERIAL PRIMARY KEY,
    repo_id BIGINT NOT NULL REFERENCES user_repositories(id) ON DELETE CASCADE,
    theme_id VARCHAR(100) NOT NULL,  -- Unique identifier for the theme
    name VARCHAR(255) NOT NULL,
    description TEXT,
    keywords JSONB DEFAULT '[]'::jsonb,
    issue_count INTEGER DEFAULT 0,
    trend VARCHAR(20),  -- rising, stable, declining
    confidence INTEGER,  -- 0-100
    detected_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(repo_id, theme_id)
);

-- Junction table for theme-issue relationships
CREATE TABLE theme_issues (
    id BIGSERIAL PRIMARY KEY,
    theme_id BIGINT NOT NULL REFERENCES detected_themes(id) ON DELETE CASCADE,
    issue_id BIGINT NOT NULL REFERENCES cached_issues(id) ON DELETE CASCADE,
    relevance_score INTEGER,  -- 0-100
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(theme_id, issue_id)
);

CREATE INDEX idx_themes_repo ON detected_themes(repo_id);
CREATE INDEX idx_theme_issues_theme ON theme_issues(theme_id);
CREATE INDEX idx_theme_issues_issue ON theme_issues(issue_id);
