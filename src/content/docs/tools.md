---
title: Query tools
description: Carly selects tools based on your question. You do not need to type their names in chat.
---

Carly selects tools based on your question. You do not need to type their names in chat.

## Server names in Carly

Ask Carly: **“Use only MoniTern’s summary to list the server names you can see. Do not run commands or use SSH.”** Copy the exact name from that list into your question.

MoniTern normally uses the display name. It substitutes a name such as `Servidor 1` if the name matches a configured destination (including an SSH alias, ignoring case), contains an IPv4-like sequence or includes `:` or `/`. This also applies to reports. The card keeps its original name.

For example, `Atlas` stays `Atlas` if its alias is `atlas-prod`. If the first enabled server is called `Production/API`, Carly sees `Servidor 1` even in English. A name conflict adds `*` until the name is unique. The number follows the order of enabled servers, so check again after reordering. If the mapping is unclear, [rename the card](../fleet/) without changing its SSH alias.

## Status and history

- `summary` and `alerts` show current status and alerts.
- `history` and `archive` retrieve recent readings and stored history respectively.
- `range` and `coverage` summarize an interval and show how much time was observed.
- `trends` compares periods and `forecast` estimates disk usage.

## Investigation

- `incidents` lists incidents and `incident` retrieves one by ID.
- `processes` retrieves instances, `leaders` groups programs and `captures` lists capture windows. Process history access is off by default.
- `maintenance` lists maintenance windows.

## Reports

`report` reads a local 24-hour or 7-day report using the saved selection. The tool does not run SSH, schedule tasks or call a model. Carly chat may still send data to your configured provider.

## Match a result to the dashboard

- `history` returns up to 30 observations, not 30 minutes.
- `range` and `coverage` take UTC Unix seconds. The start is excluded and the end included. Ask Carly to print the time zone.
- `trends` supports 1 h, 6 h, 24 h, 7 days (default) and 30 days. `forecast` uses its own [capacity history](../forecast/).
- `leaders` and `processes` return up to 25 selected results. CPU is per core. Aliases are local to the query. Missing disk rates are not zeros.
- `maintenance` reads windows, it does not schedule them. For recurring delivery use [Reports](../reports/).

[Browse prompts](../prompts/)
