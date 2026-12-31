---
title: "Coverage and resolution"
description: "Distinguish chart intervals, observed seconds and available measurements."
---

A gap means MoniTern has no observations for that stretch. It cannot tell you whether the VPS was down. Check the [connection status](../connection/) and recorded incidents separately.

![Boreal with a gap in its simulated 24-hour history](./images/en-history2.webp)

## Why 60/60 can be incomplete

Imagine one hour divided into 60 one-minute intervals. If you collect 30 seconds in every minute, all 60 intervals have data, but only 30 minutes were observed.

- **Intervals**. Each chart interval counts once if it contains data. The one-minute chart has up to 30 intervals. Other periods have up to 60.
- **Time coverage**. The comparison estimates time from recorded samples and the configured sampling interval. It is not a service uptime percentage.
- **Metric coverage**. A connection error can be recorded without a CPU reading. A missing metric does not enter the mean as zero.

## How much detail survives?

MoniTern combines older samples into wider SQLite blocks. The table shows the target block width after maintenance, not the sampling frequency or the chart spacing.

| Age | Stored resolution |
|---|---|
| Under 1 h | Individual readings, timestamped to the second |
| 1 h – 24 h | 30 s |
| 1 – 7 days | 5 min |
| 7 – 30 days | 30 min |
| After 30 days | 1 h |

Retention defaults to 365 days. MoniTern excludes blocks that cross the requested boundaries rather than inventing partial readings. If the resolution is too coarse, widen the period. Older blocks retain aggregates, not the exact second of a peak.

## Missing recent data

Check that history is enabled globally and for the server. Keep the block and a Tern window open, and verify that monitoring is not paused. Samples are saved in batches, normally every 15 seconds. In **Settings → Storage**, check the queue and save the pending batch. This cannot recreate past gaps.
