---
title: "Network traffic"
description: "Read inbound and outbound traffic from the server’s perspective."
---

Open Full view and look for the interface name. The values describe that interface, not just the SSH connection or a single application.

- **Inbound**: bytes the server receives, such as a file uploaded from your laptop.
- **Outbound**: bytes the server sends, such as a backup downloaded to your laptop.

## Rate, peak and total

The current rate is the change between readings. The peak comes from the recent series. The total is the interface counter and can reset when the system or interface restarts. It is not your provider’s monthly billing counter.

A sustained **10 MiB/s** for one minute transfers **600 MiB**, about **84 Mbit/s**. A single peak at that speed does not tell you how much data moved. Check the duration and [coverage](../coverage/) before estimating traffic.
