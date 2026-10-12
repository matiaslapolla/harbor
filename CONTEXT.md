# harbor — domain language

**Bank** — the workspaces that belong to one monitor. With
`split-monitor-workspaces`, DP-1 owns 1–10 and HDMI-A-1 owns 11–20. A bank is
read from Hyprland (`workspace.monitor`), never from a hard-coded range.

**Workspace number** — the 1-based position of a workspace inside its bank,
shown as `1`…`9`, `0` for the tenth (matching the `SUPER + <n>` keys). Workspace
11 on HDMI-A-1 has number `1`. The Hyprland id (11) is the **workspace id**.

**Strip** — the bar widget: one button per workspace number of the bar's
monitor.

**Notch** — the surface that slides down from the bottom border of the top
bar while the pointer rests on a strip button. It shows the **card row**:
one fixed-width **card** per window on that workspace (live capture, icon,
title), scrolled sideways by dragging.

**Dock** — the surface at the bottom edge of each monitor. It lists the
windows on that monitor (or only its active workspace, by **scope**) and
every group. Its **dock options** are edited from the dock's own settings
menu.

**Minimized window** — a window parked on the `special:minimized` workspace
(the minimize button of a title bar puts it there). Every dock lists it,
dimmed, after the other windows; a click brings it back to that dock's active
workspace.

**Group** — a named set of windows the user builds by hand. A group lives
until the user deletes it, even when it has no members. Members are window
addresses, so membership does not survive a logout.

**Move** — sending a window, or every member of a group, to a workspace with
`follow = false`: the user stays where they are.

**Dock style** — the look of the dock: Island, Glass, Pill, Flat or Minimal.
A style sets shape, opacity, borders and the active indicator; the colors
always come from the Omarchy theme.

**Magnification** — the optional macOS-style growth of dock icons near the
pointer. It is independent of the dock style.
