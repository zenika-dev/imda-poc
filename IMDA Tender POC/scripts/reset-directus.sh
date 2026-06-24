#!/usr/bin/env bash
set -euo pipefail

CONTAINER="directus"
URL="${DIRECTUS_URL:-http://localhost:8055}"

echo "🗑️  Removing existing container + volumes..."
docker rm -f "$CONTAINER" 2>/dev/null || true
docker volume rm directus-database directus-uploads 2>/dev/null || true

echo "🚀 Starting fresh Directus container..."
docker run -d --name "$CONTAINER" \
  -p 8055:8055 \
  -v directus-database:/directus/database \
  -v directus-uploads:/directus/uploads \
  -e KEY="poc-key-0123456789" \
  -e SECRET="poc-secret-0123456789" \
  -e ADMIN_EMAIL="admin@example.com" \
  -e ADMIN_PASSWORD="password" \
  -e WEBSOCKETS_ENABLED="true" \
  -e CORS_ENABLED="true" \
  -e CORS_ORIGIN="true" \
  directus/directus

echo "⏳ Waiting for Directus to be ready..."
until curl -sf "$URL/server/health" | grep -q '"status":"ok"'; do
  printf "."
  sleep 2
done
echo ""

echo "🔧 Running setup..."
node "$(dirname "$0")/setup-directus.mjs"
