---
title: "Compare two periods"
description: "Read two consecutive windows and understand missing changes."
---

Open **Atlas → History → 24 h → Compare**. The first column covers the previous 24 hours. The second covers the following 24 hours. Both finish at aligned boundaries, so the latest few minutes may be outside the comparison.

![Atlas with full coverage in both periods and CPU up 15.76 percentage points](./images/en-compare1.webp)

## What changed on Atlas?

In this simulation, mean CPU rose from **19.91% to 35.67%**. The difference is **15.76 percentage points**, not a 15.76% relative increase. Load rose too, while the mean write rate barely moved. The table shows observed averages, not peaks.

CPU, RAM and root disk usage change in points. Load uses the one-minute load average, not load per thread. Writes use MiB/s. MoniTern subtracts unrounded means before rounding the result, so the last decimal may differ from a hand calculation.

## Why is there a dash on Boreal?

![Boreal displays means but no changes with 28.5% and 58.3% coverage](./images/en-compare2.webp)

Both columns contain observations, but neither covers enough time. MoniTern requires **at least 70% estimated coverage for that metric in each period** to calculate a change. A dash means no valid comparison, not zero change.

For example, with 80% time coverage and valid CPU values in 75% of recorded samples, estimated CPU coverage is 0.80 × 0.75 = 60%. Even if RAM qualifies, CPU will not. [Learn how to check gaps](../coverage/).

## Which times does Compare use?

| Selected period | End aligned to |
|---|---|
| 1 h, 6 h | 30 s |
| 24 h | 5 min |
| 7 days | 30 min |
| 30 days | 1 h |

For example, at 14:14 the 24-hour comparison ends at 14:10. Check the printed boundaries before comparing it with a live reading or a Carly answer. If Compare is missing, open one server, check recording and select a supported period.
