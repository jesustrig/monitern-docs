---
title: "Daily and weekly reports"
description: "Preview a local report, choose servers and decide when to involve a model."
---

Start with **Classic** and leave scheduling off. You can check the numbers without sending the report to a model or waiting for the next delivery.

## Generate a local report

1. Open **Settings → Reports**. Choose **Classic**. Select daily for the last 24 hours or a weekday for the last seven days. The weekday sets delivery, not the start of a calendar week.
2. Select at least one section. Start with CPU, RAM and disk, incidents, comparison and disk forecast. Include at least one active server with [history](../history/) enabled globally and for that server.
3. Save the changes, then click **Generate now**. The button uses saved settings and is unavailable while you have pending edits. Look under **Last manual report**.

![Classic report for Atlas at 100% coverage and Boreal at 58.3%](./images/en-digest.webp)

## Similar CPU, different evidence

In this simulated day, Atlas averaged **35.6% CPU**, up **15.7 percentage points** from the previous period. Boreal averaged **35.8%**, but only 58.3% of the day was observed. Its missing comparison does not imply stable usage. [Check both periods](../compare/) before ranking the servers.

Neither server has a reliable [disk forecast](../forecast/) in this run. Atlas has an irregular pattern. Boreal lacks 48 hours of capacity observations. Zero incidents does not fill those gaps.

## Choose a mode

| Mode | Generate now | Scheduled delivery |
|---|---|---|
| Classic | Local figures, no model | Fixed summary without AI |
| Smart | Local figures and a request to Carly | Ask the model for a summary |
| Hybrid | Always local figures, AI only on a signal | No notification without a signal |

Smart and Hybrid can send [server names](../tools/#server-names-in-carly) and statistics to the configured provider, including on manual runs. Use [automated delivery](../automation/) to choose the time and review the signals.
