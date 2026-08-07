#!/usr/bin/env bash
# Manual deploy script for docs site — reads from .env
# Usage: ./scripts/deploy-docs.sh [--skip-checks]
#
# Required variables (see DEPLOY.md → Local config for values):
#   DEPLOY_HOST, DEPLOY_PORT, DEPLOY_USER, DEPLOY_PATH
# Get them from GitLab → Settings → CI/CD → Variables
#
# By default runs `pnpm -r lint` and `pnpm -r test:unit --run` in ALL workspaces
# before deploying. --run forces vitest to exit instead of entering watch mode.
# Runs in all workspaces because apps/docs depends on packages/vue (workspace).
# Pass --skip-checks to skip both checks (useful for hotfixes).
#
# Compares local vue package version (packages/vue/package.json) against the
# version published on npm. If local > npm, prints a non-blocking REMINDER at
# the end (docs-only deploys are still valid — translations, copy fixes, etc.).
# If npm query fails (no network or package never published), prints a strong
# warning and continues. Deploy is never aborted by the version check.
#
# Documentation: ../DEPLOY.md (sections "Manual deploy" and "Local config")

set -euo pipefail

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

log_info() { echo -e "${GREEN}[INFO]${NC} $*"; }
log_warn() { echo -e "${YELLOW}[WARN]${NC} $*"; }
log_err()  { echo -e "${RED}[ERR]${NC} $*"; }

SKIP_CHECKS=false
for arg in "$@"; do
  case "$arg" in
    --skip-checks)
      SKIP_CHECKS=true
      shift
      ;;
    *)
      log_err "Unknown argument: $arg"
      echo "Usage: $0 [--skip-checks]"
      exit 1
      ;;
  esac
done

# Load .env if exists
if [[ -f .env ]]; then
  # shellcheck disable=SC1091
  set -a
  source .env
  set +a
  log_info "Loaded .env"
else
  log_err "No .env file found. Copy .env.example to .env and fill in values."
  exit 1
fi

# Required deploy variables
REQUIRED_VARS=("DEPLOY_HOST" "DEPLOY_PORT" "DEPLOY_USER" "DEPLOY_PATH")
for var in "${REQUIRED_VARS[@]}"; do
  if [[ -z "${!var:-}" ]]; then
    log_err "Missing required variable: $var (set in .env)"
    exit 1
  fi
done

log_info "Deploying to ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PORT}${DEPLOY_PATH}"

# 0. Compare local vs published vue package version.
# Result is printed as a warning at the END of the script (not blocking),
# because docs-only deploys are valid (translations, copy fixes, etc.).
# Result is also printed now so you can Ctrl+C early if needed.
PKG_VERSION_LOCAL=""
PKG_VERSION_REMOTE=""
PKG_CHECK_RESULT="" # values: "match" | "local-newer" | "local-older" | "unpublished" | "unknown"

get_local_version() {
  # Read version from packages/vue/package.json (no jq dep — use python3 fallback)
  local pkg_file="packages/vue/package.json"
  if [[ ! -f "$pkg_file" ]]; then
    return 1
  fi
  python3 -c "import json; print(json.load(open('$pkg_file'))['version'])" 2>/dev/null \
    || grep -oE '"version"\s*:\s*"[^"]+"' "$pkg_file" | head -1 | sed -E 's/.*"([^"]+)".*/\1/'
}

get_remote_version() {
  # Query npm registry. 10s timeout so a hung network doesn't block deploy.
  timeout 10 npm view "@dowar/ionic-extra-vue" version 2>/dev/null
}

PKG_VERSION_LOCAL="$(get_local_version || true)"
PKG_VERSION_REMOTE="$(get_remote_version || true)"

if [[ -z "$PKG_VERSION_LOCAL" ]]; then
  PKG_CHECK_RESULT="unknown"
  log_warn "Could not read local package version (packages/vue/package.json missing?)"
elif [[ -z "$PKG_VERSION_REMOTE" ]]; then
  PKG_CHECK_RESULT="unpublished"
  log_warn "Package '@dowar/ionic-extra-vue' has never been published to npm (or network unreachable)"
elif [[ "$PKG_VERSION_LOCAL" == "$PKG_VERSION_REMOTE" ]]; then
  PKG_CHECK_RESULT="match"
  log_info "Vue package version in sync with npm: $PKG_VERSION_LOCAL"
elif [[ "$PKG_VERSION_LOCAL" != "$PKG_VERSION_REMOTE" ]]; then
  # Use sort -V to compare semver (works without extra deps)
  local_higher="$(printf '%s\n%s\n' "$PKG_VERSION_LOCAL" "$PKG_VERSION_REMOTE" | sort -V | tail -1)"
  if [[ "$local_higher" == "$PKG_VERSION_LOCAL" ]]; then
    PKG_CHECK_RESULT="local-newer"
    log_warn "Vue package local ($PKG_VERSION_LOCAL) > npm ($PKG_VERSION_REMOTE) — package not yet published"
  else
    PKG_CHECK_RESULT="local-older"
    log_warn "Vue package local ($PKG_VERSION_LOCAL) < npm ($PKG_VERSION_REMOTE) — unusual, check package.json"
  fi
fi

# 1. Install deps
log_info "Installing dependencies..."
pnpm install --frozen-lockfile

# 2. Lint + tests (matches CI/CD pipeline: lint → test → build)
# Note: runs in ALL workspaces (pnpm -r) because apps/docs depends on
# packages/vue via workspace — if vue fails lint/test, docs build fails too.
# --run forces vitest to exit instead of entering watch mode (CI-friendly).
if [[ "$SKIP_CHECKS" == true ]]; then
  log_warn "Skipping lint and tests (--skip-checks)"
else
  log_info "Running lint..."
  pnpm -r lint

  log_info "Running unit tests..."
  pnpm -r test:unit --run
fi

# 3. Build all packages (Vue lib + docs app)
log_info "Building packages..."
pnpm -r build

# 4. Compress docs dist
log_info "Compressing docs build..."
cd apps/docs
tar czvf ../../dist.tar.gz -C dist .
cd ../..

# 5. Upload to server
log_info "Uploading to server..."
scp -P "$DEPLOY_PORT" dist.tar.gz "${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}"

# 6. Extract on server
log_info "Extracting on server..."
ssh -p "$DEPLOY_PORT" "${DEPLOY_USER}@${DEPLOY_HOST}" \
  "cd ${DEPLOY_PATH} && tar xzvf dist.tar.gz && rm dist.tar.gz"

# 7. Cleanup local artifact
log_info "Cleaning up..."
rm dist.tar.gz

log_info "Deploy complete! Verify at: https://ionic-components.dowar.xyz/"

# 8. Final reminder about vue package publish status
# Only printed if there's something actionable.
echo ""
case "$PKG_CHECK_RESULT" in
  match)
    : # silent — nothing to do
    ;;
  local-newer)
    echo -e "${YELLOW}============================================================${NC}"
    echo -e "${YELLOW}  REMINDER: vue package NOT yet published to npm${NC}"
    echo -e "${YELLOW}  Local:  $PKG_VERSION_LOCAL${NC}"
    echo -e "${YELLOW}  npm:    $PKG_VERSION_REMOTE${NC}"
    echo -e "${YELLOW}  Docs deployed, but consumers will still get $PKG_VERSION_REMOTE from npm.${NC}"
    echo -e "${YELLOW}  Publish flow: see DEPLOY.md → 'Publishing @dowar/ionic-extra-vue'${NC}"
    echo -e "${YELLOW}============================================================${NC}"
    ;;
  local-older)
    echo -e "${YELLOW}============================================================${NC}"
    echo -e "${YELLOW}  WARNING: local vue package version is OLDER than npm${NC}"
    echo -e "${YELLOW}  Local:  $PKG_VERSION_LOCAL${NC}"
    echo -e "${YELLOW}  npm:    $PKG_VERSION_REMOTE${NC}"
    echo -e "${YELLOW}  Did you forget to pull the latest? Check git status.${NC}"
    echo -e "${YELLOW}============================================================${NC}"
    ;;
  unpublished)
    echo -e "${RED}============================================================${NC}"
    echo -e "${RED}  WARNING: vue package has NEVER been published${NC}"
    echo -e "${RED}  Local:  $PKG_VERSION_LOCAL${NC}"
    echo -e "${RED}  npm:    (not found)${NC}"
    echo -e "${RED}  Docs deployed, but the package itself isn't on npm yet.${NC}"
    echo -e "${RED}  Publish flow: see DEPLOY.md → 'Publishing @dowar/ionic-extra-vue'${NC}"
    echo -e "${RED}============================================================${NC}"
    ;;
  unknown)
    echo -e "${YELLOW}============================================================${NC}"
    echo -e "${YELLOW}  Could not verify vue package version against npm.${NC}"
    echo -e "${YELLOW}  Manual check recommended before tagging the next release.${NC}"
    echo -e "${YELLOW}============================================================${NC}"
    ;;
esac