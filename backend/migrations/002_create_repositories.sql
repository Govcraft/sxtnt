-- User repository selections: tracks which repos a user wants to monitor
CREATE TABLE user_repositories (
    id BIGSERIAL PRIMARY KEY,
    user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    github_repo_id BIGINT NOT NULL,
    owner VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    full_name VARCHAR(511) NOT NULL,  -- owner/name format
    is_active BOOLEAN NOT NULL DEFAULT true,
    last_synced_at TIMESTAMPTZ,
    sync_status VARCHAR(50) DEFAULT 'pending',  -- pending, syncing, completed, failed
    sync_error TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, github_repo_id)
);

CREATE INDEX idx_user_repos_user_id ON user_repositories(user_id);
CREATE INDEX idx_user_repos_active ON user_repositories(user_id, is_active) WHERE is_active = true;
CREATE INDEX idx_user_repos_sync ON user_repositories(sync_status, last_synced_at);
