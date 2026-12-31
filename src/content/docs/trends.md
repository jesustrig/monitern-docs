---
title: "Spike or trend?"
description: "Investigate a rise in CPU after a deployment without assigning a cause too early."
---

Atlas shows higher average CPU in the [24-hour comparison](../compare/). Did yesterday’s deployment make the service slower? The change alone cannot answer that.

## Check the timing

1. Write down the deployment time and time zone. Check whether it falls near the boundary between the two periods. If both contain a mix of old and new code, label them as mixed.
2. Check [coverage](../coverage/) on both sides. A gap during the busiest hours can lower the observed average.
3. Inspect the CPU chart. A short peak with a flat baseline suggests a burst. If the baseline also rises, check whether demand stayed higher across several intervals.
4. Check [process history](../process-history/) for the same time. If load rose but CPU stayed flat, inspect [I/O wait and pressure](../diagnostics/). A process appearing at the same time is a clue, not proof.

## Ask Carly about the same period

For a rolling comparison, copy this prompt and replace Atlas with the [server name Carly sees](../tools/#server-names-in-carly). For a past deployment, specify the exact start and end times instead.

~~~text
Use only MoniTern. Compare the latest complete 24 h window for Atlas with the previous 24 h using trends. Give the exact boundaries and time zone, coverage, mean CPU and load, and changes. Use range to check CPU peaks for those same boundaries. Separate facts from hypotheses. Do not use SSH.
~~~

Carly is optional. Your model provider may receive the selected readings. [Review the available tools](../tools/).
