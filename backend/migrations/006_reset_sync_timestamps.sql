-- Reset sync timestamps to force a full resync
-- This fixes missing issues caused by incorrect timestamp format in incremental sync
UPDATE user_repositories
SET last_synced_at = NULL,
    sync_status = 'pending'
WHERE is_active = true;
