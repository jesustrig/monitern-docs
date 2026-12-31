---
title: "Diagnostics and support"
description: "Find the next check for configuration, connection, history and notification problems."
---

Start with **Settings → Diagnostics**. If several servers stopped updating together, check the monitor and local tools first. If only one is affected, open its details.

## Missing data

| Symptom | Next check |
|---|---|
| All cards stopped changing | Check for a paused monitor. Resume with **P** only if paused. Press **R** to refresh. |
| Locked key | [Unlock the key](../keys/). Check its authorization time. This does not establish an outage. |
| SSH works in a terminal only | Test the [non-interactive connection](../connection/). If the host key changed, verify it independently. |
| One reading is missing | Check [compatibility](../compatibility/) and hidden fields in [Appearance](../appearance/). Missing is not zero. |
| Live readings but no history | Check global and server recording, then the [pending queue](../storage/). Allow time for the first batch. |
| No change or disk estimate | Check [both periods](../compare/) and the separate [forecast requirements](../forecast/). |

## Settings will not save

- If the file changed while Settings was open, note your intended edits, discard the draft and reopen Settings. Reconcile the current values before saving. MoniTern also refuses to overwrite a symbolic link.
- If Settings will not open, use the [command palette](../advanced/) to check JSON syntax, duplicate names or destinations, field ranges and file size. Do not delete the data directory.
- If the configuration is valid, check Python 3, directory permissions and free space on the machine running Tern.

## An expected message never arrived

For an incident, check [real incidents](../incidents/) and [maintenance windows](../maintenance/) before [testing desktop delivery](../notifications/). A test bypasses maintenance. For a scheduled report, check [Carly’s next run and hybrid signals](../automation/) instead.

## Security and project

For a [public bug report](https://github.com/jesustrig/monitern/issues), include Tern and MoniTern versions, OS, steps, expected and actual results, and whether one or all servers are affected. Review the [copied diagnostics](../compatibility/) before posting. Check the [release history](https://github.com/jesustrig/monitern/releases) for fixes.

:::caution
Never attach SSH keys, raw configuration, databases or unredacted screenshots. For a suspected vulnerability, follow the private [security reporting process](https://github.com/jesustrig/monitern/blob/main/SECURITY.md).
:::
