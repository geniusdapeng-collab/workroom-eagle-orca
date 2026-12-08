#!/usr/bin/env bash
# Run the three clients against the configured database without loading fixtures.
set -euo pipefail
cd "$(dirname "$0")/.."

export SERVER_HOST=127.0.0.1 SERVICE_C_DEMO_AUTH=false WORKLOOM_ALLOW_DEMO_AUTH=0 WORKLOOM_TEST_FIXTURES=0
export SERVER_PORT="${SERVER_PORT:-9317}"
export WEB_PORT="${WEB_PORT:-3530}" WEBB_PORT="${WEBB_PORT:-3531}" WEBC_PORT="${WEBC_PORT:-3532}"

pnpm db:migrate
pnpm db:seed
exec pnpm exec concurrently --kill-others --names server,pc,mobile,service \
  "pnpm -C apps/server start" \
  "pnpm -C apps/web exec vite --host 127.0.0.1 --strictPort" \
  "pnpm -C apps/webb exec vite --host 127.0.0.1 --strictPort" \
  "pnpm -C apps/webc exec vite --host 127.0.0.1 --strictPort"
