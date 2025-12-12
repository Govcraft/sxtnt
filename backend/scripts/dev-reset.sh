#!/bin/bash
# Development database reset script
# Usage: ./scripts/dev-reset.sh

set -e

echo "Terminating active connections..."
docker exec sxtnt-postgres psql -U sxtnt -d sxtnt -c \
  "SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE datname = 'sxtnt' AND pid <> pg_backend_pid();" \
  2>/dev/null || true

echo "Resetting database..."
cargo sqlx database reset -y

echo "Database reset complete!"
