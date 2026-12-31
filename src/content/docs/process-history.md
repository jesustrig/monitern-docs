---
title: "Process history"
description: "Use saved summaries and incident captures without confusing peaks with sustained activity."
---

## Investigate an earlier spike

1. In **Processes**, choose 5 min, 1 h, 6 h, 24 h or 7 days. Use Refresh to request saved readings again. Check the first and last timestamps.
2. Sort by the affected resource. Check **Samples** before comparing averages. The average only includes readings where the process was present in the selection.
3. Compare instances with programs. The chart shows interval maxima of available averages, not every instantaneous peak.
4. If an [incident](../incidents/) exists, open its processes and select Capture to compare before, during and after. The recording can include up to five minutes on either side when available.

## One sample or a sustained load?

A compiler at 210% in one reading is not necessarily responsible for more work than a service at 60% throughout ten minutes. Compare the time covered, not just the highest percentage. Missing rows do not prove a task stopped. The history keeps selected leaders, not a complete audit trail.

## Retention and privacy

Local process recording is on by default. Minute summaries default to 7 days and incident captures to 30 days. Space limits may shorten retention. If a query warns that only the latest 11,000 entries are included, select a shorter period.

Access for [Carly](../tools/) is separate and off by default. Anonymous mode substitutes aliases. Sharing names can disclose what runs on the server to your model provider.
