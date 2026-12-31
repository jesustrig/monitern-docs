---
title: "Primeras lecturas"
description: "Comprueba el monitor local antes de añadir un VPS."
---

En una instalación nueva, **Local** es el equipo que ejecuta el plugin. Abrir una sesión SSH en el panel de al lado no cambia ese destino.

## Comprobar el monitor

1. Abre el bloque de MoniTern y deja seleccionada la vista **En vivo**. Espera varias lecturas. El intervalo inicial es de dos segundos.
2. Busca CPU, RAM y disco. Selecciona **Local** para ver el detalle. Usa **Esc** para volver.
3. Pulsa **P** para pausar y otra vez **P** para reanudar. **R** solicita una lectura nueva. Si faltan datos, consulta **Ajustes → Diagnóstico**.
4. Al cabo de un minuto, selecciona **1 min**. El histórico se guarda por lotes, así que los últimos segundos pueden estar pendientes. Vuelve a En vivo.

:::note
Mantén el bloque abierto y una ventana de Tern en ejecución para recopilar y guardar muestras. No cuentes con el daemon por sí solo para monitorizar de forma continua. Un hueco no demuestra una caída.
:::

## Añadir tu primer VPS

Conserva Local para comparar y [añade Atlas por SSH](../ssh/). Si solo quieres ver servidores remotos, [desactiva Local](../fleet/) cuando Atlas esté en línea.
