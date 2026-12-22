#!/usr/bin/env bash
# One-Click AI Skills installer.
#   curl -fsSL https://raw.githubusercontent.com/ghanendra-sdet/one-click-ai-skills/main/install.sh | bash
# Extra options are passed through, e.g. ... | bash -s -- --with-tools
set -euo pipefail

REPO="${ONE_CLICK_AI_SKILLS_REPO:-https://github.com/ghanendra-sdet/one-click-ai-skills.git}"
SRC="${ONE_CLICK_AI_SKILLS_HOME:-$HOME/.one-click-ai-skills}/source"

say()  { printf '%s\n' "$*"; }
fail() { printf '\n\033[31m%s\033[0m\n' "$*" >&2; exit 1; }

command -v git >/dev/null 2>&1 || fail "git is not installed.
  macOS: run  xcode-select --install
  Linux: run  sudo apt-get install -y git"

command -v node >/dev/null 2>&1 || fail "Node.js is not installed. Install Node 18 or newer:
  macOS: brew install node     (or download from https://nodejs.org)
  Linux: https://nodejs.org/en/download/package-manager"

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
[ "$NODE_MAJOR" -ge 18 ] || fail "Node.js $NODE_MAJOR is too old. Please install Node 18 or newer from https://nodejs.org"

say "Downloading One-Click AI Skills…"
if [ -d "$SRC/.git" ] && git -C "$SRC" pull --quiet --ff-only 2>/dev/null; then
  :
else
  rm -rf "$SRC"
  mkdir -p "$(dirname "$SRC")"
  git clone --quiet --depth 1 "$REPO" "$SRC" || fail "Couldn't download $REPO. Check your internet connection and try again."
fi

# curl | bash: stdin is the script, so ask the questions on the terminal when there is one.
if [ -t 1 ] && { : </dev/tty; } 2>/dev/null; then exec node "$SRC/bin/one-click-ai-skills.mjs" install "$@" </dev/tty; fi
exec node "$SRC/bin/one-click-ai-skills.mjs" install "$@"
