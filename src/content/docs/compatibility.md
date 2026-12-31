---
title: "Check compatibility"
description: "Distinguish local dependencies from missing server metrics."
---

Open **Settings → Diagnostics** to find out why a feature is unavailable. If your question is why a VPS is slow, open the server and choose [Diagnostics](../diagnostics/) instead.

![Local tools above four monitored servers with full collection support](./images/en-compat.webp)

## Check the computer running Tern

Select **Recheck** after changing the local tools. This checks the computer running Tern, not the packages installed on the VPS.

| Feature | What to check locally |
|---|---|
| Save settings, process history and check storage | Python 3 |
| Remote monitoring | OpenSSH client and a trusted alias |
| Unlock protected keys | OpenSSH 8.9+ with destination constraints, `ssh-agent`, `ssh-add`, Python 3 and KDialog or Zenity |
| Fallback notifications | `notify-send`. Tern can still show its own [notifications](../notifications/) without it. |

## Check one server

Choose **Details** beside the server. Its status reflects the latest reading. **Full** means the collector found its tools, not that the VPS is healthy. **Partial** means some readings can still be used.

| Missing tool on the monitored system | Effect |
|---|---|
| `ip` | The IP address can be missing while network counters still work. |
| `df` | No root usage. Check whether `df -kP /` works for the monitoring account. |
| `ps` | No process list. Check `ps` and permissions on `/proc`. |
| `getconf` | Missing per-process rates. Check `getconf CLK_TCK`. |

After fixing a server, return to the monitor and press **R** for a fresh reading. An incompatible collector, a locked key and a local error are different from an outage. [Troubleshoot by symptom](../help/).

## Copy diagnostics

**Copy diagnostics** includes the plugin version, local checks and numbered server statuses. It omits server names, addresses and paths. Review the text anyway. A screenshot of this screen still shows the names. [Privacy checklist](../privacy/).
