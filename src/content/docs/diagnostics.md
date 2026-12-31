---
title: "Resource pressure"
description: "Read CPU time, virtualization, Linux PSI and device queues."
---

Open a server and choose **Diagnostics**. This view explains where tasks spend time. **Settings → Diagnostics** instead checks tools and compatibility.

![Atlas diagnostic view with CPU, PSI, latency and IOPS](./images/en-diagnosis.webp)

## Where did CPU time go?

- **User and system**. Application code versus kernel work, including interrupt handling in the system reading.
- **I/O wait**. CPU time accounted as idle while I/O was pending. Compare with device latency and blocked tasks. It is not disk utilization.
- **Steal**. Time a virtual CPU waited while the hypervisor ran other work. Repeated spikes can suggest contention. A zero reading cannot rule out every host limit.

## What does PSI measure?

Pressure Stall Information measures the share of time tasks were delayed by a resource. **Some** means at least one task was waiting. **Full** means all non-idle tasks were stalled at once. MoniTern shows full stalls for memory and I/O, not CPU.

In this simulation, CPU PSI of 5% means about 50 ms of waiting per second for at least one task. It does not mean 5% CPU usage. Look for sustained pressure alongside a growing queue, blocked tasks and higher latency. A missing reading is not zero.

[Interpret disk activity](../io/)
