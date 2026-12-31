---
title: "CPU, carga y tiempo activo"
description: "Distingue el uso total de CPU de la demanda por hilo."
---

## ¿Por qué un núcleo marca el 100 % y la CPU el 25 %?

El porcentaje principal representa el equipo completo. En cuatro CPU lógicas, un hilo ocupado y tres inactivos dan aproximadamente un 25 %. Una tarea de un solo hilo podría estar ya al límite. Revisa C0, C1 y las demás barras en Normal o Completa. Linux puede mover una tarea entre núcleos.

La gráfica utiliza lecturas consecutivas. Mira la duración junto a CPU en lugar de suponer que siempre abarca un minuto. Tras reconectar, deja tiempo para dos lecturas.

## Interpretar los tres valores de carga

La carga estima cuántas tareas están ejecutándose, listas para ejecutarse o en espera no interrumpible, a menudo por E/S. Los valores corresponden a 1, 5 y 15 minutos. No son porcentajes.

Ejemplo: **6, 3, 2** en cuatro hilos indica que la demanda reciente supera las medias largas. La carga de un minuto por hilo es **6 ÷ 4 = 1,5**. Antes de culpar a la CPU, compara las tareas bloqueadas, la espera de E/S y la [presión de recursos](../diagnostics/).

## ¿Reinicio o desconexión?

El tiempo activo se cuenta desde el arranque del sistema, no desde la conexión SSH. Si vuelve a empezar, busca un reinicio en Incidencias. Un hueco seguido de un tiempo activo coherente no demuestra un reinicio.
