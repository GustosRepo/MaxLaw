#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for file in .env .env.local .env.production .env.production.local; do
  if [[ -e "$file" ]]; then echo "QA requires an isolated checkout without $file" >&2; exit 1; fi
done
[[ -f .next/maxlaw-qa-build ]] || { echo "Missing isolated QA build" >&2; exit 1; }
exec env -i PATH="$PATH" HOME="$HOME" CI=true NEXT_TELEMETRY_DISABLED=1 \
  DISABLE_MONITORING=true NEXT_PUBLIC_RECAPTCHA_SITE_KEY=local-only \
  node_modules/.bin/next start -H 127.0.0.1 -p 4187
