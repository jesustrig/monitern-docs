---
title: "Storage and backups"
description: "Check pending samples, verify SQLite and protect history before shortening retention."
---

Open **Settings → Storage** to check local files for all servers. These figures describe the computer running Tern, not free space on the VPS. For remote capacity, see the [disk forecast](../forecast/).

![Storage after saving a pending batch and passing the SQLite check](./images/en-storage.webp)

## Is a pending batch a problem?

Not by itself. With the defaults, MoniTern samples every two seconds and saves a batch every 15 seconds. The queue holds data awaiting import. A queue size displayed as 0.00 MiB is rounded.

1. Click **Refresh** to read the current sizes.
2. Click **Save batch** to send buffered readings for import. Keep the block and a Tern window open. Refresh again after a save interval.
3. If the queue keeps growing, check local free space, write permissions and [Python 3 availability](../compatibility/). When the metrics queue fills, recording new samples stops. Do not delete the queue to clear the warning.

## Check the database

Select **Check**. SQLite runs a read-only `quick_check` on `metrics.sqlite3` and, if present, `processes.sqlite3`. A pass does not prove complete [coverage](../coverage/). The check neither repairs files nor recovers gaps.

If the database cannot open, check permissions and whether any history has been written. If SQLite reports integrity errors, stop writes and preserve the original directory before [requesting help](../help/).

## Retention and limits

![Local recording controls for retention, batch interval and queue limit](./images/en-history.webp)

| Settings → History | Default | Range |
|---|---:|---:|
| Metrics and closed incidents | 365 days | 1–365 days |
| Process summaries by minute | 7 days | 1–30 days |
| Incident process captures | 30 days | 1–365 days |
| Space for processes | 256 MiB | 8–4096 MiB |
| Metrics queue | 128 MiB | 1–1024 MiB |
| Batch interval | 15 s | 1–60 s |

Active incidents are retained. The process budget removes the oldest summaries first and has a separate queue of up to 16 MiB. Turning recording off keeps existing data.

:::caution
Before reducing retention or process space, pause monitoring, save the pending batch, allow imports to finish and close all MoniTern blocks. [Back up the entire data directory](../update/#back-up-your-data), including queues and SQLite companion files. Raising a limit later cannot restore deleted readings.
:::
