---
title: "Instances and programs"
description: "Compare a single PID with the combined cost of a program."
---

Open **Atlas → Processes → Live**. Sort by CPU, RSS, reads or writes. Select a row to follow it in the charts above the table using up to five minutes of available readings.

## Which process uses the most CPU?

![Individual processes sorted by CPU with nginx above two postgres processes](./images/en-instances.webp)

In this simulation, **nginx** leads with 22%. The two postgres instances use 15% and 8%. Each PID identifies one process at that moment. A PID can be reused after a process exits.

## Which program uses the most CPU?

![Grouped view showing postgres first with two instances](./images/en-program.webp)

Select **By program**. Now **postgres** leads with 23% because MoniTern adds both instances. The count describes instances, not connections, containers or user sessions. Identical short names can belong to unrelated workloads.

## How to read a row

- **CPU**. 100% equals one logical thread. On eight threads, 300% is roughly three threads or 37.5% of total capacity, not 300% of the machine.
- **RSS**. Resident memory in MiB. Shared pages can be counted in several processes. The sum is not exclusive physical memory.
- **Read and write**. Rates in KiB/s. A dash means no value was available, often due to permissions. Do not rank missing values as zero.
- **State**. R means running or runnable, S interruptible sleep, D uninterruptible sleep and Z a terminated process awaiting collection by its parent. A sleeping process may have used CPU earlier in the interval.

[Find out what was running earlier](../process-history/)
