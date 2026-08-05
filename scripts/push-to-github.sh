#!/usr/bin/env bash
#
# Creates the GitHub repo and pushes this project to it.
#
#   ./scripts/push-to-github.sh              → repo named "macinato", public
#   ./scripts/push-to-github.sh my-name      → a different repo name
#   VISIBILITY=private ./scripts/push-to-github.sh
#
# Requires you to be signed in first — that step is yours, and only yours:
#
#   gh auth login --web --git-protocol https
#
set -euo pipefail
cd "$(dirname "$0")/.."

REPO="${1:-macinato}"
VISIBILITY="${VISIBILITY:-public}"

GH="$(command -v gh || echo "$HOME/.local/bin/gh")"
if [ ! -x "$GH" ]; then
  echo "✗ GitHub CLI not found."
  echo "  Install it (brew install gh) or see DEPLOY.md for the manual git push."
  exit 1
fi

if ! "$GH" auth status >/dev/null 2>&1; then
  echo "✗ Not signed in to GitHub."
  echo
  echo "  Run this first, approve it in the browser, then run this script again:"
  echo
  echo "      $GH auth login --web --git-protocol https"
  echo
  exit 1
fi

# Refuse to push a dirty tree — what lands on GitHub should be what you tested.
if [ -n "$(git status --porcelain)" ]; then
  echo "✗ You have uncommitted changes. Commit or stash them first:"
  git status --short
  exit 1
fi

OWNER="$("$GH" api user --jq .login)"
echo "→ Signed in as $OWNER"

if git remote get-url origin >/dev/null 2>&1; then
  echo "→ origin already set to $(git remote get-url origin)"
  git push -u origin main
else
  echo "→ Creating $OWNER/$REPO ($VISIBILITY) and pushing…"
  "$GH" repo create "$REPO" --"$VISIBILITY" --source=. --remote=origin --push
fi

echo
echo "✓ Pushed. https://github.com/$OWNER/$REPO"
echo
echo "Next: import it at https://vercel.com/new — then DEPLOY.md steps 2–4"
echo "for the domain and the booking form."
