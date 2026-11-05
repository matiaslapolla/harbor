# harbor

Workspaces and a notch for the [Omarchy](https://omarchy.org) shell,
built for setups where each monitor owns its own bank of workspaces
([split-monitor-workspaces](https://github.com/zjeffer/split-monitor-workspaces)).

- **Strip.** The bar shows the workspace numbers of its own monitor. With
  DP-1 on 1–10 and HDMI-A-1 on 11–20, both bars read `1 … 0`, and those are
  the keys you press.
- **Notch.** Rest the pointer on a number and a notch drops from the bar's
  bottom border. It holds one card per window on that workspace, each the
  same width, with a live capture, the app icon and the window title. Drag
  the row (or use the wheel) when there are more cards than fit. Slide along
  the numbers and the notch follows.

Each monitor's bank comes from Hyprland, so a single-monitor setup works too:
the strip then shows that monitor's workspaces. A bank only holds workspaces
that exist. Without persistent workspaces (`enable_persistent_workspaces` in
split-monitor-workspaces), an empty workspace does not show in the strip, and
the numbers after it shift down.

## Install

```sh
omarchy plugin add https://github.com/matiaslapolla/harbor.git --enable --yes
```

To hack on it, clone it anywhere and run `./install.sh`. That symlinks the
checkout into `~/.config/omarchy/plugins/`.

The strip replaces the stock workspace numbers. Take `omarchy.workspaces`
(or any other workspaces widget) out of `bar.layout` in
`~/.config/omarchy/shell.json`.

Needs Hyprland 0.56+ (Lua dispatchers) and Omarchy's Quickshell shell.

## Interactions

| Where | Action | What it does |
|---|---|---|
| strip | click | focus that workspace |
| strip | scroll | previous / next workspace in this bank |
| strip | rest the pointer | drop the notch for that workspace |
| notch | drag sideways, or scroll | scroll the cards |
| notch | click a card | focus that window |
| notch | click "Empty" | focus the workspace |

## Settings

The strip and notch settings go under the widget's entry in
`~/.config/omarchy/shell.json`, or through Setup > Plugins:

```json
{ "id": "matiaslapolla.harbor", "count": 10, "hoverDelayMs": 180, "livePreview": true, "cardWidth": 220, "visibleCards": 3 }
```

| Key | Default | Meaning |
|---|---|---|
| `count` | `10` | how many workspaces of the bank the strip shows |
| `hoverDelayMs` | `180` | how long the pointer rests on a number before the notch drops |
| `livePreview` | `true` | live window captures in the cards; `false` draws app icons |
| `cardWidth` | `220` | width of each card in pixels |
| `visibleCards` | `3` | cards shown before the row scrolls |

## Windows off screen

With a scrolling layout, Hyprland parks windows outside the monitor and does
not render them, so they give no live capture. Their card reads "Off screen"
and shows, dimmed, the last frame the notch saw of them. A window the notch
has never seen on screen shows its icon.

## Glass bars

Do not use the theme's accent colour on the bar if you run a glass bar such as
True Glass. It keys that colour out, so the strip marks the focused workspace
with a pill.

## Development

```sh
make check   # manifest validation, qmllint syntax gate, node --test over lib/
```

Banks, dispatch strings and card geometry are plain JavaScript in `lib/`, with
tests in `test/`. The QML files only wire them to Quickshell.
