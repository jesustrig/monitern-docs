---
title: "Advanced settings"
description: "Tune the sampling interval and layout or edit servers.json safely."
---

To collect fewer readings, change **Settings → Monitoring → Update frequency**. To fit more servers on screen, use **Appearance**. These controls solve different problems.

![Monitoring settings with a two-second interval and three color thresholds](./images/en-metrics.webp)

## What to change

| Field | Default | Effect |
|---|---|---|
| `interval` | 2 s | 1–60 seconds between readings per server. Longer intervals can miss short spikes. |
| `levels` | 60, 80, 90 | Three increasing percentages from 1 to 100. Only affects colors, not [alerts](../alerts/). |
| `columns` | 3 | Up to 1–3 columns, depending on available width. |
| `limit` | 9 | 1–16 servers per page. The inventory can hold up to 32. |
| `processLimit` | 10 | 1–10 processes per server. The [view](../views/) can show fewer. |

For a four-server grid, set two columns and four servers per page. Keep the two-second interval if you still need short bursts. Change [batch saving](../storage/) separately.

## Edit servers.json

1. Save pending edits in Settings. Open **Settings → About → Open JSON** or search the command palette for **MoniTern: edit servers**. Make a private copy of the original file.
2. Edit one field at a time. Use JSON without comments or trailing commas. Keep the file at or below 64 KiB.
3. Save, return to the monitor and press **C**. Verify the server names and interval. **R** refreshes readings without reloading the file.

:::caution
This complete example monitors only the local machine. Do not paste it over your inventory. In an existing file, change only the fields you need.
:::

~~~json
{
  "servers": [
    {
      "name": "Local",
      "localHost": true
    }
  ],
  "interval": 5,
  "columns": 2,
  "limit": 4,
  "processLimit": 5,
  "levels": [
    60,
    80,
    90
  ],
  "history": {
    "enabled": true,
    "flushSeconds": 15,
    "sharing": "off"
  }
}
~~~

Each server needs a unique name and destination. Use either `localHost: true` or an [SSH alias](../ssh/), never both. If the file fails to load, reopen it from the palette, restore the saved copy and press **C**. [Troubleshoot saving](../help/).
