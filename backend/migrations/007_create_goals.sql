-- Roadmap goals (user-defined objectives linking to issues)
CREATE TABLE roadmap_goals (
    id BIGSERIAL PRIMARY KEY,
    repo_id BIGINT NOT NULL REFERENCES user_repositories(id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    status VARCHAR(50) NOT NULL DEFAULT 'planned',  -- planned, in_progress, completed, deferred
    target_release VARCHAR(100),  -- Optional version target (e.g., "v1.2", "Q1 2025")
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Junction table for goal-issue relationships
CREATE TABLE goal_issues (
    id BIGSERIAL PRIMARY KEY,
    goal_id BIGINT NOT NULL REFERENCES roadmap_goals(id) ON DELETE CASCADE,
    issue_id BIGINT NOT NULL REFERENCES cached_issues(id) ON DELETE CASCADE,
    linked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(goal_id, issue_id)
);

CREATE INDEX idx_goals_repo ON roadmap_goals(repo_id);
CREATE INDEX idx_goals_status ON roadmap_goals(status);
CREATE INDEX idx_goal_issues_goal ON goal_issues(goal_id);
CREATE INDEX idx_goal_issues_issue ON goal_issues(issue_id);
