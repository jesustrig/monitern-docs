---
title: "Your first readings"
description: "Verify local monitoring before adding a VPS."
---

On a fresh installation, **Local** means the machine running the plugin. Opening an SSH shell in a neighboring pane does not change that target.

## Check the monitor

1. Open the MoniTern block and leave it in **Live**. Wait for several readings. The default sampling interval is two seconds.
2. Look for CPU, RAM and disk usage. Select **Local** for details. Use **Esc** to return.
3. Press **P** to pause and **P** again to resume. **R** requests a fresh reading. If data is missing, check **Settings → Diagnostics**.
4. After a minute, select **1 min**. History is saved in batches, so the latest seconds may still be pending. Return to Live.

:::note
Keep the block open and a Tern window running to collect and save samples. Do not assume the daemon alone provides continuous monitoring. Missing samples do not prove downtime.
:::

## Add your first VPS

Keep Local for comparison and [add Atlas over SSH](../ssh/). If you only want remote machines, [disable Local](../fleet/) once Atlas is online.
