# Five agents: read in this order

1. `1-commands/`  what you can run (`commands.md`) and the script that sets everything up (`start-agents.sh`)
2. `2-layout/`    the window: `agents5.json`, the `crew` panel (five boxes), and backgrounds
3. `3-agents/`    the five agent prompts and `shared-rules.md` (ask first, always say what you need back)

## What you get
- A modern dark Philadelphia map background (`philly-map.png`). A matte skyline is also included (`philly-skyline.png`): change `background.image` in the layout to use it.
- The Crew panel: one box per agent (Maya, Jordan, Alex, Riley, Sam) showing working / at home / waiting on you, what they're doing, and what they need back from you. A gold box means they need you.
- Agents write their own card to `~/agent-board/agent-N.md`. They propose before they act.

## Honest limits
- The map is a stylized look, not live GPS, and it does not track anyone. The background is a still image; only the status dots animate.
- Not tested in the app yet: no Herdr window was available when this was written. Run `herdr-app check <mod folder>` on `mods/crew` first.
