---
title: "Automate report delivery"
description: "Schedule a summary, understand hybrid signals and troubleshoot a missing delivery."
---

For a daily health check at 09:00, use a Classic report. For a weekly review only when something needs attention, choose Hybrid and a weekday. Both use the same MoniTern schedule. Changing it replaces the previous plan.

## Set up a delivery

1. Check the [manual report](../reports/) first. Under **Settings → Reports**, choose the mode, frequency, local hour and minute.
2. Enable **Schedule with Carly**, save and check the next run. The controls use the local time of the Tern window. The status shows **UTC**.
3. Keep MoniTern and a Tern window open before and during delivery. The window prepares the summary up to ten minutes beforehand. Do not rely on the daemon alone to deliver a missed report.

![Daily classic report at 15:00 local time with next run at 14:00 UTC](./images/en-schedule.webp)

In this example, 15:00 local time and 14:00 UTC are the same instant. Check the offset for the scheduled date, especially around daylight saving changes.

## When does Hybrid use AI?

One signal on one selected server is enough to request a summary of the report. These checks are independent of [live alert thresholds](../alerts/).

| Section | Signal |
|---|---|
| Always | Current coverage below 70% or no samples |
| Metrics or comparison | Missing current CPU, RAM or root disk value |
| Metrics | Mean CPU ≥ 80%, RAM ≥ 85% or root disk ≥ 80% |
| Incidents | At least one incident in the report |
| Comparison | An increase of at least 10 percentage points in CPU, RAM or root disk |
| Forecast | A projection puts 90% usage or exhaustion within 30 days |

In the [Atlas and Boreal example](../reports/), Boreal alone triggers Hybrid because coverage is low. Turning off comparisons would not suppress that signal.

## If nothing arrives

- Check the last and next runs in Reports. A quiet Hybrid run can be expected. It does not certify server health. Verify the readings with a manual report.
- Check **Carly → Scheduled** for a paused task. Resume it to apply pending changes. If you deleted it in Carly, disable scheduling in MoniTern, save, then enable and save again.
- To stop delivery, disable scheduling and save. This does not pause monitoring. [Maintenance windows](../maintenance/) silence incident notifications, not the report schedule.
