---
title: "Update or uninstall"
description: "Protect your history before replacing the plugin."
---

## Back up your data

Version 1.0.1 reorganizes the code. Upgrading from 1.0.0 requires no data migration. Keep a backup anyway.

1. Pause monitoring. In **Settings → Storage**, save the pending batch. Close all MoniTern blocks before copying files.
2. Copy the entire data directory, not just servers.json. The usual Linux path is `~/.local/state/tern/plugin-data/monitern/`. If Tern uses a custom state directory, locate `plugin-data/monitern` there.
3. Keep the copy private. It can include server aliases, databases and pending samples. Save any local plugin code edits separately.

## Replace the code

Download and verify the [release package](../install/#install-the-release). Extract it, but skip the fresh install command. Run these commands from the directory containing the extracted `monitern` folder.

~~~sh
tern plugin install ./monitern --force && tern plugin list
~~~

The `--force` flag replaces the installed plugin code. Check for `ready`, reopen the block and verify server names and history. You may need to unlock keys again.

## Return to 1.0.0

Close the blocks. Download the [1.0.0 release](https://github.com/jesustrig/monitern/releases/tag/v1.0.0) and its matching checksum into a separate empty directory. Verify and extract that version, then repeat the replacement above. Reinstalling code does not restore deleted data.

## Uninstall

Disable scheduled reports under **Settings → Reports**. Check Carly for remaining MoniTern tasks, close the blocks and run `tern plugin remove monitern`. Tern retains the local data directory.
