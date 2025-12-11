-- Living summaries for issues (cached AI-generated summaries)
CREATE TABLE living_summaries (
    id BIGSERIAL PRIMARY KEY,
    issue_id BIGINT NOT NULL REFERENCES cached_issues(id) ON DELETE CASCADE UNIQUE,
    current_state TEXT NOT NULL,
    blockers JSONB DEFAULT '[]'::jsonb,
    key_decisions JSONB DEFAULT '[]'::jsonb,
    next_steps JSONB DEFAULT '[]'::jsonb,
    confidence INTEGER,  -- 0-100
    comment_count_at_generation INTEGER,  -- Track when summary was generated
    generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_summaries_issue ON living_summaries(issue_id);
CREATE INDEX idx_summaries_stale ON living_summaries(issue_id, comment_count_at_generation);
