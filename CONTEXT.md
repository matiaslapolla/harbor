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
