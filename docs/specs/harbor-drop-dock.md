# harbor: drop the dock

**Status:** approved 2026-11-05 · **Source:** user request to keep the stock Omarchy dock only

## Problem
Omarchy now ships its own dock (`omarchy.dock`). Each monitor runs two docks: `harbor-dock` and `omarchy-dock`. The user wants the stock dock only.

## Goal
- Harbor draws no dock.
- The strip and the notch work as before.
- Harbor has no code that only the dock used.

## Non-goals
- Change the strip or the notch.
- Change the stock dock or its settings.
- Merge or delete the `dock-styles` branch. That branch keeps the only copy of the dock styles work.
- Delete `~/.local/state/omarchy/settings/harbor.json`.

## Design

### Plugin kinds
The manifest drops the `service` kind and its entry point. Harbor becomes a `bar-widget` plugin only. The strip and the notch do not use the service, so they need no change.

### Removed files
`Service.qml`, `Dock.qml`, `DockMenu.qml`, `lib/groups.js` and `test/groups.test.mjs` go. `AppIcon.qml` stays, because the notch uses it.

### Removed features
Window groups, the `harbor` IPC target and the move-to-workspace menu go with the dock. Only the dock used them.

### Library cleanup
These functions lose their last caller, so they go with their tests:

- `windowTileWidth` in `lib/geometry.js`
- `minimizedWorkspace`, `moveWindow`, `closeWindow` and `batchArgv` in `lib/dispatch.js`
- `labelOf` and `banksByMonitor` in `lib/banks.js`

### Docs
`README.md` and `CONTEXT.md` stop describing the dock. Older specs stay as a record.

## Acceptance criteria
- [ ] `make check` passes.
- [ ] `hyprctl layers` shows `omarchy-dock` and no `harbor-dock` on each monitor.
- [ ] The bar shows the strip on each monitor.
- [ ] A pointer that rests on a strip number drops the notch.
- [ ] `manifest.json` lists `bar-widget` as the only kind.
- [ ] No file outside `docs/` mentions the dock, groups or the `harbor` IPC target.
