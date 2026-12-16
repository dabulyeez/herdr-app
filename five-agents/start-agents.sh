#!/usr/bin/env bash
# Creates a "Agents" space with five tabs. Agent 1 leads; 2-5 take its assignments.
# Run on the machine where the Herdr app is open. Nothing here sends or files anything.
set -euo pipefail

RULES="Rules: draft and organize only. Never send email, submit a claim, pay anything or change an account without the user's explicit OK. Never write SSNs, passwords or full account numbers into files or messages. Log what you did in the daily log."

space_json=$(herdr-app do space.new --name "Agents")
space=$(printf '%s' "$space_json" | python3 -c 'import sys,json; print(json.load(sys.stdin)["space"])')

new_tab () { # name, task
  herdr-app do tab.new --space "$space" --name "$1" --argv '["claude"]' --task "$2 $RULES"
}

new_tab "Agent 1 Lead" "You are Agent 1, the lead. Tabs Agent 2-5 are your team: use 'hc' (see hc --help) to find their terminals, send each its assignment, check their screens, and take over whatever they leave unfinished. Report one short status summary to the user each time they check in."
new_tab "Agent 2 Shopify" "You are Agent 2. Wait for Agent 1's assignment. Your area: audit and keep the user's Shopify store updated; list problems found before changing anything."
new_tab "Agent 3 Benefits" "You are Agent 3. Wait for Agent 1's assignment. Your area: unemployment/benefits, IRS and leave-pay paperwork; keep a dated record of calls, documents and deadlines."
new_tab "Agent 4 Identity" "You are Agent 4. Wait for Agent 1's assignment. Your area: identity-theft recovery (credit freezes, ID.me, bank fraud cases); track each case number and follow-up date."
new_tab "Agent 5 Files" "You are Agent 5. Wait for Agent 1's assignment. Your area: keep files organized and write the daily to-do list from morning to night."

echo "Done. Switch layout with ctrl-shift-l (or: herdr-app do layout.switch --name agents5)."
