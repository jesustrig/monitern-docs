---
title: "Leer el panel"
description: "Pasa de la cuadrícula al detalle, el diagnóstico y los procesos de un servidor."
---

Empieza en **En vivo**. Antes de comparar valores, lee la cabecera. Indica cuántos equipos están en línea, el intervalo de muestreo y si hay alertas o claves bloqueadas. Un servidor bloqueado no es un servidor sin actividad.

## Elegir una vista

Compara [los cinco modos](../views/) para elegir cuánta información mostrar. Si quieres cambiar las columnas o elegir qué se oculta primero, consulta [Apariencia](../appearance/).

## Centrarse en un equipo

Pulsa **Atlas** o usa **1** para abrir el primer servidor. En un bloque ancho, General muestra Atlas en detalle y mantiene un resumen de los demás equipos de la página. Al estrechar el bloque, dejan de verse, pero siguen monitorizados.

![Detalle de Atlas con otros tres servidores a su derecha](../images/es-detail.webp)

*Tern con lecturas simuladas. Pulsa Esc para volver a la cuadrícula.*

## Leer las gráficas

- Empieza arriba con [CPU y carga](../cpu/). La línea muestra actividad reciente. Las barras separan los núcleos lógicos.
- La siguiente fila separa la [memoria](../memory/) de la [capacidad del disco](../io/). Un porcentaje indica cuánto está ocupado, no la velocidad a la que cambia.
- Lee las leyendas de las gráficas dobles. La [red](../network/) muestra entrada y salida. La actividad de disco muestra lectura y escritura. Compara unidades y valores, no la altura de gráficas diferentes.

## Procesos

Abre [Procesos](../processes/) para identificar programas activos, [Diagnóstico](../diagnostics/) para revisar la presión de recursos o [Histórico](../history/) para comparar periodos si el registro está activo.

:::note
**P** pausa el monitor, no solo la gráfica que estás leyendo. Pulsa de nuevo para reanudar. **R** actualiza lecturas. **C** recarga servers.json. [Todos los atajos](../settings/).
:::
