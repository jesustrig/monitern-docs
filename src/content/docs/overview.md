---
title: "What is MoniTern?"
description: "Choose between local and remote monitoring in Tern."
---

MoniTern brings up to 32 Linux machines into a single Tern block. Compare them side by side, then select one to inspect its processes, historical readings and incidents.

![Atlas, Boreal, Cirrus and Delta in a two-column grid](./images/en-live.webp)

*Real Tern session with four simulated servers. A new installation starts with just Local.*

## Where to start

- **Try it on your computer.** [Install the plugin](../install/) and [check Local](../first/). No VPS, SSH key or AI subscription needed.
- **Monitor a VPS.** [Configure an SSH alias](../ssh/). MoniTern runs read-only collection commands through SSH without installing a remote agent.
- **Investigate an incident.** [Simulate a CPU spike](../simulations/) without stressing a real server.

## What stays on your computer?

History is stored locally in SQLite. Desktop alerts work without AI. [Carly](../carly/) is optional. If you ask it to analyze data, your configured model provider may receive those readings.
