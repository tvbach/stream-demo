#!/bin/bash
set -e

# Remove a potentially pre-existing server.pid for Rails.
rm -f /app/tmp/pids/server.pid

# Wait for database to be ready
echo "Waiting for database..."
until PGPASSWORD=$POSTGRES_PASSWORD psql -h "$DATABASE_HOST" -U "$POSTGRES_USER" -c '\q'; do
  >&2 echo "Postgres is unavailable - sleeping"
  sleep 1
done

echo "Database is up!"

# Create database if it doesn't exist
bundle exec rails db:create 2>/dev/null || true

# Run database migrations
bundle exec rails db:migrate 2>/dev/null || echo "No migrations to run"

# Then exec the container's main process (what's set as CMD in the Dockerfile).
exec "$@"
