---
title: "RAM, cache and swap"
description: "Use available memory and pressure to interpret Linux RAM usage."
---

MoniTern calculates used RAM as **total minus available**. In the [Full view](../views/) Atlas has about 8 GiB total and 3 GiB available. That leaves roughly 5 GiB used, even though less than 1 GiB is completely free.

## Free versus available

- **Free** is currently unused RAM.
- **Available** estimates what Linux can give new work without swapping, including memory it can reclaim.
- **Cache** speeds up access to data. Do not add it to available memory: the two can overlap.

## Does swap usage mean trouble?

Swap usage is a quantity, not a transfer rate. Pages can remain there after a busy period. “Not configured” means there is no swap capacity, not that it is empty.

If available RAM keeps falling, inspect memory PSI in [Diagnostics](../diagnostics/). Then sort [processes](../processes/) by RSS and compare several readings. One large reading cannot prove a leak.
