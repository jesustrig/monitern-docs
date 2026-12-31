---
title: "Simulation lab"
description: "Practise opening an alert and reading its chart without connecting to a VPS."
---

The lab creates five minutes of fictional readings immediately. It does not open an SSH connection, change your thresholds or stress a real server. Any live monitoring already running continues separately.

## Try a full CPU cycle

1. Open **Settings → Alerts → Lab** and select **Complete CPU cycle**.
2. Click **Simulate**. Switch to another app within five seconds to see the desktop notification.
3. Click the notification. Unlike a [test notification](../notifications/), this opens a chart, not a live server.

![KDE notification for the simulated CPU cycle](./images/en-simulate.webp)

## Read the two steps in the chart

![Simulated CPU rises to 90%, then to 99%, then recovers after 90 seconds](./images/en-opensimulate.webp)

The first step reaches **90%**, above the fictional 85% threshold. After **45 seconds**, CPU rises to **99%** and the incident escalates. At **90 seconds** it recovers. The list therefore shows a resolved incident whose highest severity was critical.

These are scripted events, not a replay of your own [alert rules](../alerts/). The timestamps are in the past because the entire cycle is ready to inspect when you click.

## Five more scenarios

| Scenario | What to look for |
|---|---|
| High CPU | A warning without escalation. |
| Memory exhausted | A spike in RAM instead of CPU. |
| Disk full | The disk usage line, not write throughput. |
| SSH disconnect | A gap in readings, not a fall to zero. |
| Reboot | A restart event and a brief gap before CPU activity resumes. |

## Reopen or remove examples

Missed the notification? Choose **Incidents → Simulations** or **View simulations** in the lab. Open a row to revisit its chart. Use **Real incidents** to switch back.

The lab keeps the latest **50** examples. **Delete simulations** clears all saved examples without deleting [real incidents](../incidents/). A notification cannot reopen a deleted example.
