---
title: "Desktop notifications"
description: "Test desktop delivery and check where an interactive notification takes you."
---

To check delivery, you only need a test notification. You do not have to lower a threshold or disconnect a VPS.

1. Open **Settings → Alerts**. Under **Apply rules to**, choose an active server. Global uses the first active server in the list.
2. Select **Test** and switch to another application **within five seconds**. Leave Tern running.
3. Click the desktop notification. In this KDE Plasma example, the test opens Atlas in the live view. It creates no incident.

![KDE test notification for Atlas, marked as not a real incident](./images/en-test.webp)

## Where does a click take me?

| Interactive notification | Destination |
|---|---|
| Test | Live server details |
| Opening, escalation or recovery | The corresponding [incident](../incidents/) |
| Simulation | The [lab chart](../simulations/), if still saved |

If Settings has unsaved changes, look for the option to view the destination without losing your draft. If a save is in progress, let it finish first.

## No desktop banner?

- Check Tern. With the window in front, you may see an in-app message instead. Repeat with another application in focus.
- Check desktop notification permissions for Tern and Do Not Disturb. A fallback banner sent through `notify-send` has no link back to the panel.
- If the test works but real alerts stay quiet, check [maintenance windows](../maintenance/) and the [incident list](../incidents/). The test bypasses maintenance and does not validate the rule.
