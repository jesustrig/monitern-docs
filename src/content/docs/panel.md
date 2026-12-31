---
title: "Read the dashboard"
description: "Move between the grid, server details, diagnostics and processes."
---

Start with **Live**. Look at the top line before comparing values. It shows how many servers are online, the sampling interval and any alerts or locked keys. A locked server is not a server with zero activity.

## Choose a view

Use the [five-view comparison](../views/) to pick the right density. To change the number of columns or choose what disappears first, open [Appearance](../appearance/).

## Focus on one machine

Select **Atlas** or press **1** for the first server. In a wide block, General shows Atlas in full and keeps compact readings for the other servers on the same page. Narrow the block and the other servers disappear from view, not from monitoring.

![Atlas in detail with three other servers to its right](./images/en-detail.webp)

*Tern with simulated readings. Press Esc to return to the grid.*

## Read the charts

- Start at the top with [CPU and load](../cpu/). The line shows recent activity. The bars separate logical cores.
- The next row separates [memory](../memory/) from [disk capacity](../io/). A percentage tells you how much is occupied, not how quickly it changes.
- Read the labels on the paired lines. [Network](../network/) shows incoming and outgoing traffic. Disk activity shows reads and writes. Compare units and values, not the height of different charts.

## Processes

Choose [Processes](../processes/) to identify active programs, [Diagnostics](../diagnostics/) to check for resource pressure or [History](../history/) to compare periods if recording is enabled.

:::note
**P** pauses the monitor, not just the graph you are reading. Press it again to resume. **R** refreshes readings. **C** reloads servers.json. [All shortcuts](../settings/).
:::
