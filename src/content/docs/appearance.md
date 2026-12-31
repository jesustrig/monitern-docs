---
title: "Layout and colors"
description: "Control the grid, hidden metrics, refresh rate and color thresholds."
---

## Fit more servers in one block

Open **A → Appearance**. For four servers, start with two columns and four servers per page. For a fifth server, raise the page size to six or keep four and use **[** and **]** to switch pages. Column count is a maximum. A narrow block may show fewer columns.

| Setting | Default | Range |
|---|---:|---:|
| Columns | 3 | 1–3 |
| Servers per page | 9 | 1–16 |
| Process rows per server | 10 | 1–10 |

The process limit is an upper bound. The selected view and available height can reduce it further. Save your initial view in Appearance. Use the selector above the grid to try a different layout.

## Keep the CPU cores visible longer

Use **Hide metrics** to remove entire sections. If you only want to change what disappears first when the automatic layout runs out of height, edit `hideFirst` in [servers.json](../advanced/#edit-serversjson).

Merge these properties into your existing configuration. Do not replace the file.

~~~json
{
  "hide": ["swap"],
  "hideFirst": ["networkChart", "processes", "ramDetail", "swap", "io", "cores"]
}
~~~

This hides swap and drops the network chart before the core bars. The priority applies while Automatic is shrinking the Normal layout. It cannot force cores into Compact or Minimal. A server’s own list replaces the corresponding global list. Press **C** to reload.

## Sampling and colors

Under **Settings → Monitoring**, choose 1 to 60 seconds between readings. The default is 2 seconds. A longer interval can miss short bursts. The default color levels are 60%, 80% and 90%. Keep them in ascending order.

:::tip
A disk at 83% can change color without triggering an incident. Configure [alert rules](../alerts/) separately.
:::
