---
title: "Read the history"
description: "Choose a time window and distinguish averages, peaks and last available values."
---

To investigate yesterday’s activity, open a server, select **History → 24 h** and check the timestamps. This is a rolling day, not the previous calendar day. For several servers at once, choose the period above the grid.

![Atlas history with average and peak CPU, memory, disk and transfer rates](./images/en-history1.webp)

*Tern with simulated data. The example uses Atlas throughout this section.*

## Choose the right window

| Question | Period | Compare |
|---|---|---|
| Was that a brief spike? | 1, 5, 15 min | No |
| What changed after the deployment? | 1 h, 6 h | Yes |
| Is usage rising over time? | 24 h, 7 days, 30 days | Yes |
| What was the long-term pattern? | 1 year | No |

## Read the chart in three steps

1. Check the time range and **intervals with data**. A long range does not guarantee complete observations. [Check coverage](../coverage/) before drawing conclusions.
2. Compare the CPU mean and peak lines. Each point summarizes an interval. A high peak with a low average suggests a short burst. The minimum, average and maximum above the chart summarize the selected period.
3. Read the other legends separately. RAM, disk, network and I/O show the last available interval value for each metric, not its average for the whole day. Those intervals may differ.

Select **General** to return to live server details or **Live** in the grid. A historical query does not pause collection.

## Compare periods

Open the server, choose a supported period and select **Compare**. [Read the previous and current columns](../compare/) before interpreting a change.

## Estimate remaining space

The [root disk forecast](../forecast/) uses its own observation window. Choosing 1 h does not extrapolate one hour of writes.
