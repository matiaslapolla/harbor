# harbor v1.2 — dock styles and magnification

Status: approved 2026-10-12. Builds on [harbor v1.1](harbor-v1.1.md); where the
two disagree, this one wins. Terms are in [CONTEXT.md](../../CONTEXT.md).

## Why

- The bar can now be swapped for waybar layouts with very different looks
  (islands, pills, flat panels). The dock has one look, so it cannot follow.
- Large docks are hard to aim at; a macOS-style magnification helps and is a
  matter of taste, so it is optional.

## Decisions

1. A new dock option, `style`, picks one **dock style**: Island, Glass, Pill,
   Flat or Minimal. Island is the current look and stays the default.
2. Colors always come from the Omarchy theme (`Color.*`). A style changes
   shape, opacity, borders and the active indicator, never the palette.
3. Each style is a row of plain data in `lib/styles.js` (`dockLook(style)`).
   `Dock.qml` reads the traits; it does not branch on style names.
4. Glass is a translucent background with an accent border. Omarchy keeps
   Hyprland blur off, so harbor does not add blur; a blur provider (such as
   the True Glass plugin) can target the `harbor-dock` namespace.
5. A new boolean dock option, `magnify`, scales icons near the pointer. It is
   independent of the style and off by default.
6. Both options are edited from the dock settings menu, like the others. The
   existing IPC method `setDock` covers them with no change.

## Behaviour

### Dock styles

| Style | Shape | Background | Border | Active indicator |
|---|---|---|---|---|
| Island | rounded box, floats above the edge | opaque | thin, 45% | bar under the icon |
| Glass | rounded box, floats above the edge | 55% opaque | accent, 60% | bar under the icon |
| Pill | fully rounded capsule, tighter padding | opaque | thin, 45% | dot under the icon |
| Flat | full monitor width, flush with the edge, square corners | opaque | top edge only | bar under the icon |
| Minimal | no box, floats above the edge | none | none | dot under the icon |

- Flat reserves its height with no gap under it; the others keep the
  Hyprland outer gap.
- Tooltips and menus open above the dock in every style.

### Magnification

- With `magnify` on, an icon's scale is `1 + 0.5 × f`, where `f` falls from 1
  at the pointer to 0 at 2.5 tiles away along a cosine curve. Icons grow up
  from their bottom edge; the dock box and tile widths do not change, so
  nothing under the pointer moves.
- The pointer leaving the dock returns every icon to scale 1 with a short
  animation. Group tiles do not magnify.
- With `magnify` off, the existing 1.08 hover scale stays.

### Dock settings

| Option | Values | Default |
|---|---|---|
| Style | Island, Glass, Pill, Flat, Minimal | Island |
| Magnify | on, off | off |

## Acceptance criteria

- [ ] `make check` passes.
- [ ] Unit tests cover: `style` and `magnify` as dock options (valid, invalid, strings from IPC, defaults in `emptyState` and `parse`); `dockLook` for every style and for an unknown style (falls back to Island); `magnifyScale` at the pointer, at the falloff edge, past it, and with no pointer.
- [ ] The dock settings menu has a Style button group with the five styles and a Magnify toggle; changes apply at once.
- [ ] Each style renders as in the table on a live dock, colored by the current Omarchy theme.
- [ ] Flat spans the monitor width, sits flush with the bottom edge and reserves its height.
- [ ] With magnify on, icons near the pointer grow and neighbours grow less; leaving the dock resets them.
- [ ] A `harbor.json` without `style` or `magnify` loads with the defaults.
- [ ] `CONTEXT.md` defines **Dock style** and **Magnification**.
