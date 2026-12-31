---
title: "CPU, load and uptime"
description: "Distinguish total CPU usage from demand for a logical core."
---

## Why is one core at 100% but CPU at 25%?

The main percentage covers the entire machine. On four logical CPUs, one busy thread and three idle ones give about 25%. A single-threaded task may already be at its limit. Check C0, C1 and the other bars in Normal or Full. Linux can move a task between cores.

The chart uses consecutive readings. Check the duration printed beside CPU instead of assuming it always spans one minute. After reconnecting, allow time for two readings.

## Read the three load values

Load estimates how many tasks are runnable or in uninterruptible sleep, often waiting for I/O. The values represent 1, 5 and 15 minutes. They are not percentages.

Example: **6, 3, 2** on four threads means recent demand is higher than the longer averages. The one-minute load per thread is **6 ÷ 4 = 1.5**. Before blaming CPU, compare blocked tasks, I/O wait and [resource pressure](../diagnostics/).

## Restart or lost connection?

Uptime measures time since the machine booted, not the age of the SSH connection. If it resets, check Incidents for a reboot. A gap followed by continuous uptime is not evidence of a restart.
