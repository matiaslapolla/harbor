.pragma library

// Dock styles as data. Dock.qml reads these traits and never branches on a style name.
//   radius:     "card" (theme corner radius), "full" (capsule) or "none"
//   fill:       background opacity, 0 for no box
//   border:     border opacity; borderColor "border" or "accent"; edge "all" or "top"
//   fullWidth:  span the monitor; flush: sit on the screen edge with no gap
//   padScale:   multiplier for the box padding
//   indicator:  "bar" (widens when active) or "dot"
var DOCK_STYLES = {
  island: { radius: "card", fill: 1, border: 0.45, borderColor: "border", edge: "all", fullWidth: false, flush: false, padScale: 1, indicator: "bar" },
  glass: { radius: "card", fill: 0.55, border: 0.6, borderColor: "accent", edge: "all", fullWidth: false, flush: false, padScale: 1, indicator: "bar" },
  pill: { radius: "full", fill: 1, border: 0.45, borderColor: "border", edge: "all", fullWidth: false, flush: false, padScale: 0.6, indicator: "dot" },
  flat: { radius: "none", fill: 1, border: 0.45, borderColor: "border", edge: "top", fullWidth: true, flush: true, padScale: 1, indicator: "bar" },
  minimal: { radius: "card", fill: 0, border: 0, borderColor: "border", edge: "all", fullWidth: false, flush: false, padScale: 1, indicator: "dot" }
}

function dockLook(style) {
  return DOCK_STYLES.hasOwnProperty(style) ? DOCK_STYLES[style] : DOCK_STYLES.island
}

var MAGNIFY_MAX = 0.5
var MAGNIFY_REACH = 2.5

// Icon scale for a tile centred at `centerX` with the pointer at `pointerX`
// (both in the same coordinates); a negative pointerX means no pointer.
function magnifyScale(pointerX, centerX, tileSize) {
  if (pointerX < 0 || !(tileSize > 0)) return 1
  var distance = Math.abs(pointerX - centerX) / (tileSize * MAGNIFY_REACH)
  if (distance >= 1) return 1
  return 1 + MAGNIFY_MAX * (1 + Math.cos(Math.PI * distance)) / 2
}
