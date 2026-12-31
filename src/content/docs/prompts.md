---
title: "Carly prompt library"
description: "Copy a question to diagnose a server, investigate an incident or review a forecast."
---

Copy a block into [Carly](../carly/). Replace Atlas and Boreal with the [server names Carly sees](../tools/#server-names-in-carly). Each question stands alone. Review your provider settings before sharing readings.

## Which VPS needs attention?

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Check whether monitoring is running, paused or misconfigured.
List current alerts, CPU, RAM and root disk usage per server.
Separate locked, stale and unavailable servers.
Rank only servers with fresh data and give one reason per priority.
Treat missing values as unknown.
~~~

## CPU or disk contention?

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Review the last 15 minutes on Atlas.
Compare CPU, one-minute load (load1), steal, I/O wait, CPU and I/O pressure, disk busy time and latency.
Report load in tasks. The logical CPU count is unavailable, so do not estimate load per thread.
Separate peaks from sustained activity.
Give the strongest evidence for each explanation and say what is missing.
Give exact times, time zone and coverage.
~~~

## Reconstruct the last incident

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Find the latest resolved incident on Atlas.
Stop if none exists.
Give its ID, rule, severity, opening and recovery times.
Compare CPU, RAM, load and disk writes during the incident with 15 minutes before and after.
Mark incomplete windows.
Separate facts from hypotheses.
Give exact times, time zone and coverage.
~~~

## Which programs coincided with the spike?

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
For the last resolved incident on Atlas, check whether process captures overlap it.
If access is disabled or no samples overlap, stop.
Show the top three programs by CPU and RAM separately, with sample counts.
Distinguish per-core CPU from total capacity.
Do not equate processes with sessions or claim causality.
Give exact times, time zone and coverage.
~~~

## Compare consecutive days

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Compare the latest complete 24-hour window on Atlas with the preceding 24 hours.
Give mean CPU, RAM, root disk usage, load and writes.
Express percentage changes in points.
Leave changes unavailable when metric coverage is below 70% in either period.
Give exact times, time zone and coverage.
~~~

## Compare two servers fairly

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Compare Atlas and Boreal over exactly the same six hours.
Show CPU mean and peak, one-minute load (load1) in tasks, available RAM and root disk usage.
Flag the missing logical CPU counts. Do not rank servers by raw load alone.
Give coverage separately and flag gaps at busy times.
Explain when different hardware or missing data makes a ranking misleading.
Give exact times, time zone and coverage.
~~~

## When could the disk fill up?

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Read the root disk forecast for Atlas.
Give the reading time, available GiB, consumption rate and forecast coverage.
Separate days to 90% from days to exhaustion.
If there is no projection, explain the reported reason.
Do not extrapolate from write speed.
Treat missing values as unknown.
~~~

## Review the saved report

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Read the local report using the saved server and content selection.
State the reporting period if available.
Summarize the top three findings and missing data.
Do not create a task or change the schedule.
Treat missing values as unknown.
~~~

## Why was there no alert?

~~~text wrap
Use only MoniTern. No shell, SSH or changes.
Check whether monitoring is running, paused or misconfigured.
List current alerts and incidents recorded on Atlas in the last hour.
List configured global and server maintenance windows that overlap that hour.
Flag possible silences. MoniTern cannot confirm notification delivery.
If expired windows are unavailable, say so.
Do not create or cancel any windows.
Treat missing values as unknown.
~~~

For recurring checks, [configure delivery](../automation/). To verify an answer, review [coverage](../coverage/), [process selection](../process-history/) or the [disk forecast](../forecast/).
