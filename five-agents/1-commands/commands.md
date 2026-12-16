# Commands (step 1)

Run `herdr-app commands` for the full list with arguments.

## Look and inspect
    herdr-app ls        # spaces, tabs, terminals (sub-agents under their parent)
    herdr-app status    # layout, focus, overlays, errors
    herdr-app shot      # screenshot of the window
    herdr-app check <mod folder>

## Tabs and agents
    herdr-app do tab.new --name "fix login" --argv '["claude"]' --task "..."
    herdr-app do tab.rename --name "new name"
    herdr-app do tab.select --index 2
    herdr-app do agent.next        # also agent.prev, agent.focus
    herdr-app do pane.split:right

## Layout
    herdr-app do layout.switch --name agents5   # or ctrl-shift-l
    herdr-app do layout.reset                   # back to a shipped layout
    ctrl-alt-shift-escape                       # emergency reset to default

## Core (hc)
    hc --help          # start terminals, read screens, send text, wait for an agent
