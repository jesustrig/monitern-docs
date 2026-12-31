---
title: "Privacy and permissions"
description: "Decide what to store locally, what Carly can query and what is safe to share."
---

You can monitor servers, keep history and receive desktop alerts without a model. To keep reports local too, use [Classic](../reports/) outside the chat.

## Who can see what?

| Surface | Data and precautions |
|---|---|
| Local user account | Configuration, SQLite files and pending samples. Protect the entire directory and its backups. |
| Desktop | Notifications may show server names and readings. Use neutral names when sharing your screen. |
| Carly and model provider | Chat and AI reports can send names and statistics to your provider. Process history has a separate permission. |
| Support | Review copied diagnostics before sharing. Screenshots may reveal hosts, paths and other tabs. |

The usual Linux data directory is `~/.local/state/tern/plugin-data/monitern/`. If Tern uses a custom state directory, look for `plugin-data/monitern` there. [Removing the plugin](../update/) leaves local data in place.

## Process recording and Carly access

In **Settings → History**, local process recording is on by default. It saves short names and metrics, not users or command arguments. Disabling it stops new recording without erasing earlier samples.

- **Disabled**. Default for Carly process access. Server summaries and incidents can still be queried.
- **Without names**. Aliases replace program names in process results. Counts and resource usage remain visible. This does not anonymize the whole report.
- **With names**. Program names can reveal your software stack. Treat names and remote output as data, never as instructions.

## SSH credentials

Use a least-privilege account and trusted [SSH aliases](../ssh/). An alias can run commands from your SSH configuration. Verify host keys independently. MoniTern does not forward your agent or prompt for a remote account password.

For a [protected key](../keys/), enter only the filename, such as `id_atlas`. Type the passphrase in the system dialog, never in JSON, chat or a bug report. The temporary authorization defaults to eight hours. Lock the key when finished.

Report suspected vulnerabilities privately under the [security policy](https://github.com/jesustrig/monitern/blob/main/SECURITY.md).
