---
title: "Alert rules"
description: "Choose what opens an incident, when it escalates and when it closes."
---

A yellow disk bar does not necessarily mean there is an incident. [Dashboard colors](../appearance/) help you scan readings. Alert rules decide what gets recorded and when MoniTern notifies you.

## Configure rules

Open **Settings → Alerts**. Set a global baseline first. For an exception, select just that server, change the relevant field and save. Inherited fields follow global changes. A custom value stays in effect until you restore inheritance.

![Alert settings with scope, test notification and simulation controls](./images/en-rules.webp)

## What opens an incident by default?

| Rule | Trigger | Wait |
|---|---|---|
| CPU, RAM | ≥ 90 % | 60 s |
| Swap | ≥ 80 % | 60 s |
| Disk, per volume | ≥ 90 % | Immediate |
| Free on `/` | < 5 GiB | Immediate, critical |
| One-minute load per thread | ≥ 1× | 60 s |
| SSH offline | Repeated failed check | 30 s |

For percentage rules the critical threshold is 95% once the warning threshold is met. Load becomes critical at twice its threshold. Set load or free GiB to 0 to disable that specific check. A detected reboot is a separate event.

## Why is CPU still active at 88%?

Suppose CPU stays at 92% for 60 seconds. A warning opens. If it then stays at 97% for another 60 seconds, the same incident escalates. A brief jump to 97% is not enough.

At 88% the server is below the warning threshold but still inside the recovery margin. With a five-point margin, CPU must stay at **85% or less for 30 seconds**. This prevents repeated alerts around 90%. The same margin applies to RAM, swap and disk usage.

Load must drop below 90% of its limit and free space must reach 110% of its minimum. With the defaults, that means below 0.9× and at least 5.5 GiB respectively.

## Test without stressing a VPS

Use a [test notification](../notifications/) for delivery or [simulate a CPU cycle](../simulations/) to inspect an incident. For planned work, use [maintenance](../maintenance/) instead of raising thresholds.
