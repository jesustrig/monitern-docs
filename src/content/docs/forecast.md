---
title: "Disk forecast"
description: "Estimate when the root filesystem could reach 90% or run out of space."
---

Open **Atlas → History → 24 h → Compare**. Look below the table for **Disk / forecast**. If the section is missing, check that disks are visible in [Appearance](../appearance/). The forecast covers the root filesystem `/`, not every mounted volume.

![Atlas forecast with 20 GiB available and a daily consumption of 2 GiB](./images/en-compare1.webp)

## Five days or ten?

In the simulation, Atlas has a 100 GiB root filesystem with 80 GiB used and 20 GiB available at the last reading. Available space has been shrinking by 2 GiB per day. The forecast starts from this reading, not the 78.99% period average in the table.

- **90% used**. Another 10 GiB to reach 90 GiB used. At 2 GiB per day, that takes **5 days**.
- **Space exhausted**. 20 GiB available divided by 2 GiB per day gives **10 days**. Use available space directly because some blocks can be reserved.

The 90% marker is fixed for this projection. It does not change your [alert rules](../alerts/). Check the timestamp before acting. For an offline server this is a historical estimate.

## How the rate is estimated

MoniTern uses up to seven days of completed three-hour blocks. It compares available space across pairs of blocks and takes the median rate of change. This reduces the influence of a single unusual reading. The newest capacity reading supplies the starting point.

Selecting a different comparison period does not change that calculation. The coverage below the table belongs to the forecast, not the two compared periods. Disk write speed is not the growth rate: rewriting a file can use bandwidth without consuming more space.

## Why is there no projection?

| Situation | What to check |
|---|---|
| No capacity history | Check root disk readings and history settings. |
| Short history or resize | Allow at least 48 hours of observations at the current capacity. The open three-hour block does not count yet. |
| Gaps | At least 70% coverage and 48 observed hours are required. Check for missing recent blocks. |
| Stale reading | The last capacity reading is more than six hours old. Check the connection and recording. |
| Stable or falling usage | No sustained growth supports a date. A reliable change under 0.05 GiB/day in either direction counts as stable. |
| Irregular growth | Check for cleanups or large temporary files. Recheck once the pattern settles. |

:::caution
No projection does not mean the disk has enough space. If free space is already low, check the volume now rather than waiting for a date.
:::
