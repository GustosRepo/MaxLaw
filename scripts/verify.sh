#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mode=${1:-full}
case "$mode" in quick|full) ;; *) echo 'Expected quick or full' >&2; exit 2 ;; esac
root="$PWD"
lab=$(mktemp -d "${TMPDIR:-/tmp}/maxlaw-check.XXXXXXXX")
trap 'rm -rf "$lab"' EXIT
mkdir -p quality-report
report=$(mktemp -d "$root/quality-report/run.XXXXXXXX")
echo "Report: $report"
git rev-parse HEAD > "$report/base.txt"
git status --short >> "$report/base.txt"
# Only versionable working files. No .env, ignored build output or symlinks.
git ls-files --cached --others --exclude-standard -z | node -e '
const fs = require("node:fs"), path = require("node:path");
for (const file of fs.readFileSync(0,"utf8").split("\0")) {
  if (!file || file.split("/").some(p=>p.startsWith(".env")) || !fs.existsSync(file)) continue;
  if (!fs.lstatSync(file).isFile() || fs.realpathSync(file)!==path.resolve(file)) throw Error("Unsupported path "+file);
  const target = path.join(process.argv[1],file);
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.copyFileSync(file,target);
}' "$lab/site"
cd "$lab/site"
# Strip inherited service credentials from all build and test subprocesses.
clean() {
  env -i PATH="$PATH" HOME="$lab" CI=true NEXT_TELEMETRY_DISABLED=1 \
    npm_config_cache="${npm_config_cache:-$HOME/.npm}" \
    PLAYWRIGHT_BROWSERS_PATH="${PLAYWRIGHT_BROWSERS_PATH:-$HOME/.cache/ms-playwright}" \
    DISABLE_MONITORING=true NEXT_PUBLIC_RECAPTCHA_SITE_KEY=local-only "$@"
}
failed=0
record() { echo "- $1 $2" | tee -a "$report/summary.md"; }
run() {
  local label=$1
  shift
  echo "Starting $label"
  if "$@" > "$report/$label.log" 2>&1; then record PASS "$label"; return 0; fi
  failed=1
  record FAIL "$label"
  if [[ "$label" == browser ]]; then
    # Keep synthetic browser diagnostics visible without uploading traces or service logs.
    tail -n 400 "$report/browser.log"
  fi
  return 1
}
scan() {
  case "$(uname -sm)" in
    'Darwin arm64') arch=darwin_arm64; digest=b40ab0ae55c505963e365f271a8d3846efbc170aa17f2607f13df610a9aeb6a5 ;;
    'Linux x86_64') arch=linux_x64; digest=551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb ;;
    *) echo 'Use Apple Silicon or Linux x64'; return 1 ;;
  esac
  curl -fsSL --max-time 90 --retry 2 "https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_$arch.tar.gz" -o "$lab/tool.tgz" &&
    echo "$digest  $lab/tool.tgz" | shasum -a 256 -c - &&
    tar -xzf "$lab/tool.tgz" -C "$lab" gitleaks &&
    clean "$lab/gitleaks" dir . --redact --no-banner --verbose
}
run secrets scan || :
run dependencies clean npm audit --fetch-retries=1 --omit=dev --audit-level=high || :
if run install clean npm ci --no-audit --no-fund; then
  run unit clean node_modules/.bin/playwright test -c playwright.unit.config.ts || :
  run lint clean npm run lint || :
  run types clean node_modules/.bin/tsc --noEmit || :
  if [[ "$mode" == quick ]]; then exit "$failed"; fi
  if run build clean npm run build; then
    run http clean node_modules/.bin/playwright test --project=server seo-migration.spec.ts || :
    if run chromium clean node_modules/.bin/playwright install --only-shell chromium; then
      if run launch clean node -e "require('@playwright/test').chromium.launch().then(browser => browser.close())"; then
        run browser clean PLAYWRIGHT_HTML_OUTPUT_DIR="$report/browser" PLAYWRIGHT_HTML_OPEN=never node_modules/.bin/playwright test --project=desktop --project=mobile --reporter=list,html --max-failures=0 || :
      else record SKIP browser; fi
    else record SKIP browser; fi
    # Reuse only the synthetic production build in a fresh Actions workspace.
    if [[ "${GITHUB_ACTIONS:-}" == true ]]; then
      [[ ! -e "$root/.next" ]] || { echo "Refusing to overwrite .next"; exit 1; }
      mv .next "$root/.next"
      touch "$root/.next/maxlaw-qa-build"
    fi
  else record SKIP 'http and browser'; fi
elif [[ "$mode" == quick ]]; then record SKIP 'unit, lint and types'
else record SKIP 'unit, lint, types, build, http and browser'; fi
exit "$failed"
