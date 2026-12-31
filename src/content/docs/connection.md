---
title: "Connection problems"
description: "Distinguish authentication, connectivity and collector problems."
---

Open **Settings → Diagnostics**. Check the local tools, then open the affected server’s details.

| Status | What to check |
|---|---|
| Connecting | Wait for a complete reading before diagnosing a failure. |
| Locked | Check [key expiry and shared keys](../keys/). |
| Unlocking | Check for the system passphrase dialog. |
| Check authentication | Verify the account, public key and selected identity. |
| No connection | Check hostname, port, VPN and host fingerprint. |
| Partial | Open [Details](../compatibility/) to identify which readings depend on the missing tool. |
| Incompatible collector | Check Linux, `/proc`, `sh` and `awk` on the target. If you see **Incompatible · missing** followed by a tool name, start there. |
| Local error | Check [local dependencies](../compatibility/) before assuming an outage. |

## SSH works in a terminal but the block fails

With ordinary OpenSSH authentication, try a separate non-interactive connection from the same local account:

~~~sh
ssh -T -o BatchMode=yes -o StrictHostKeyChecking=yes -o ControlPath=none -o ForwardAgent=no atlas-prod true
~~~

A regular terminal may prompt for input or reuse an open connection. This command does neither. It cannot test the private agent that MoniTern creates for a protected key. For that case, check the [unlock flow](../keys/) inside Tern.

:::caution
If the server identity changed, stop and confirm the new fingerprint independently. Do not disable host verification.
:::

After fixing the cause, press **R**. If you edited servers.json, press **C** first. [Prepare a support request](../help/) if the issue persists.
