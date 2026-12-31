---
title: "Investigate an incident"
description: "Find a recorded incident and compare the readings before, during and after it."
---

Open **Incidents** (`I`) in the grid. If you have no real incidents, [create a simulation](../simulations/) and choose **Simulations** to practise with the list below.

![Incident filters and a resolved CPU example in the simulations list](./images/en-lablist.webp)

## Find the right event

Filter real incidents by VPS, state, severity and period. If a known incident is missing, clear the filters and check that you are not viewing simulations. Select a row to inspect it.

| State | Meaning |
|---|---|
| Active | Recovery has not been confirmed. Check the latest reading. |
| Resolved | The recovery condition held long enough. A critical incident can be resolved. |
| Stopped | Monitoring of this rule stopped, for example after disabling it. Recovery is unknown. |
| Reboot | A boot change was detected. It does not need a recovery event. |

## Reconstruct a real incident

1. Check the rule, threshold and extreme value. For free space the extreme is the **minimum**, not the maximum.
2. Distinguish the first detection from opening. The time between them can be the [sustained period](../alerts/). Select the opening, escalation or recovery timestamp to move the chart.
3. Choose a range from five minutes to seven days. Use `[` and `]` to move back and forward. Compare the same metrics before and after the event. [Missing readings](../coverage/) do not mean zero activity.
4. If [process history](../process-history/) was enabled, check which programs were recorded at that time. A busy process now cannot explain an earlier peak by itself.

Use the live VPS view to check whether the problem persists. For an optional second opinion, [ask Carly](../carly/) to separate observations from possible causes. The lab example has a fixed chart and does not offer these live actions.
