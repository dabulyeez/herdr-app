#!/usr/bin/env bash
# Step 1. Creates an "Agents" space with five tabs. Agent prompts live in ../3-agents/.
# Run on the machine where the Herdr app is open. Nothing here sends or files anything.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
AGENTS="$HERE/../3-agents"
RULES="$(cat "$AGENTS/shared-rules.md")"

space_json=$(herdr-app do space.new --name "Agents")
space=$(printf '%s' "$space_json" | python3 -c 'import sys,json; print(json.load(sys.stdin)["space"])')

new_tab () { # tab name, prompt file
  herdr-app do tab.new --space "$space" --name "$1" --argv '["claude"]' --task "$(cat "$AGENTS/$2") $RULES"
}

new_tab "Agent 1 Lead"     agent-1-lead.md
new_tab "Agent 2 Shopify"  agent-2-shopify.md
new_tab "Agent 3 Benefits" agent-3-benefits.md
new_tab "Agent 4 Identity" agent-4-identity.md
new_tab "Agent 5 Files"    agent-5-files.md

echo "Done. Switch layout with ctrl-shift-l (or: herdr-app do layout.switch --name agents5)."
