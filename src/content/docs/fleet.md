---
title: "Organize servers"
description: "Manage local and remote targets without losing their history."
---

Press **A → Servers** inside the block. The list supports up to 32 entries including disabled ones. You can have one local machine and multiple [SSH aliases](../ssh/).

![Four example servers with Edit and Add server controls](./images/en-fleet.webp)

## Add or rename a server

Choose **Add server** or **Edit**. Select **This server** for the local machine. For a remote machine, leave it off and enter only the SSH alias, such as `atlas-prod`.

Choose a unique display name of up to **64 UTF-8 bytes**. An ASCII letter takes one byte, but `é` takes two. A short name like `Atlas` also makes it easier to [identify the server in Carly](../tools/#server-names-in-carly). Confirm the form and save the settings.

![Atlas editor with monitoring and history enabled](./images/en-edit.webp)

:::tip
To rename Atlas, change the display name only. The history key uses the SSH alias, ignoring case. Changing the alias creates a different history identity. Do not reuse the same alias for a different VPS if you need separate records.
:::

## Arrange the grid

Use the position controls to move servers up or down. For Atlas, Boreal, Cirrus and Delta, put them in that order. In Appearance choose two columns and four servers per page. Widen the block if needed. If Local is also enabled, you have five entries. Use **[** and **]** to switch pages.

## Stop recording a machine

| Action | Effect after saving |
|---|---|
| Turn off history for Atlas | Live readings continue. No new history for Atlas. |
| Disable monitoring | Keeps the entry without connecting. |
| Remove server | Removes the entry but retains history and SSH keys. |

Per-server recording also requires global history to be enabled.
