---
title: "Disk space and I/O"
description: "Separate capacity issues from latency and throughput."
---

## How much space is left?

Full view shows all reported mount points. Other grid views show the first one when disks are visible. Check the mount label before assuming the value describes all storage. A volume using 85 GiB out of 100 GiB is 85% occupied even while idle. Use the reported free space, since some blocks may be reserved.

## Is storage slowing down the server?

The read and write charts show bytes per second. They measure device activity, not the change in used space. Overwriting a file can generate writes without increasing its size.

| Metric | Interpretation |
|---|---|
| IOPS | Completed operations per second. |
| Latency | Mean milliseconds per completed operation. No operations means no latency sample. |
| Queue / in flight | Average outstanding work versus requests at collection time. |
| Highest activity | Busy time of the busiest reported device, not a sum across disks. |

Example: 1,024 reads per second at 4 KiB each produce 4 MiB/s. The same throughput can come from four 1 MiB reads. Compare latency, queue and I/O pressure against your own baseline before concluding the disk is saturated.

[Check the disk forecast](../forecast/)
