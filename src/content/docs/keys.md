---
title: "Protected keys"
description: "Unlock encrypted private keys with a temporary SSH agent."
---

Use this flow if the private key on your computer needs a passphrase. It does not store a password for the remote account.

## Before you unlock

- Verify the [host key](../ssh/) of **each** destination. The private agent uses `~/.ssh/known_hosts` to restrict where the key can be used.
- Install OpenSSH 8.9 or later with destination constraints, `ssh-agent`, `ssh-add`, Python 3 and KDialog or Zenity in a graphical session. Check **Settings → Diagnostics**.
- Keep the private key `~/.ssh/id_atlas` and matching public key `~/.ssh/id_atlas.pub` together.

## Configure Atlas

![Authentication settings showing OpenSSH defaults and an eight-hour unlock duration](./images/en-auth.webp)

The example shows the default OpenSSH setup before choosing a protected key.

1. In **Settings → Authentication**, edit Atlas. Enter **id_atlas** in **Protected key**, without the directory or `.pub`. Save.
2. In the grid, select **Unblock** on Atlas. Check the destinations in the system dialog. Cancel if any are unexpected.
3. Enter the passphrase in the system dialog. Wait for fresh readings. Choose **Block** to end access early.

:::caution
The local dialog passes the passphrase to OpenSSH. Never paste it into a MoniTern field, servers.json, a support issue or Carly. The plugin does not forward the agent to the VPS.
:::

## Shared keys and expiry

If Atlas and Boreal both use `id_atlas`, they share one temporary agent. Blocking the key affects both servers. Use separate keys if you need independent access.

The default duration is eight hours. Changing it locks all protected keys again. On expiry, unlock the group again. A locked server is not necessarily down.
