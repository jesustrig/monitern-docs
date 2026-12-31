---
title: "Silence alerts for maintenance"
description: "Mute real notifications for one VPS or all servers without pausing monitoring."
---

If you are about to restart Atlas, silence **Atlas only**. MoniTern keeps recording incidents while monitoring runs. A pause would stop collecting the readings you may need afterwards.

:::caution
Maintenance silences real notifications, **including critical alerts**. Test notifications and simulations still arrive.
:::

## Silence one server now

1. Open **Settings → Maintenance → New interval**. Change **All servers** to Atlas.
2. Leave the start at **Now** and select a duration, for example 15 minutes. Check the end time.
3. Click **Silence now**. The change applies immediately without saving Settings. Confirm the scope under **In progress**.

![A one-hour silence for all servers in the isolated lab, with an End button](./images/en-quiet.webp)

*The screenshot shows a global silence. Use this scope only if the work affects every server.*

## Schedule a future window

Choose a date instead of **Now**. Select the local hour, minute (00, 15, 30 or 45) and duration, from 5 minutes to 24 hours. Review both timestamps before selecting **Schedule**. Each interval is a single occurrence.

## Why is Atlas still muted?

A global window runs from 02:00 to 03:00. Atlas also has a window from 02:45 to 03:30. Other servers resume notifications at 03:00. Atlas stays muted until **03:30**. Ending just one interval does not cancel the other.

Use **Cancel** for a future interval or **End** for an active one. After the work, review [incidents](../incidents/) for that server and period rather than waiting for old notifications.
