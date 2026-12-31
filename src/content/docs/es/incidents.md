---
title: "Investigar una incidencia"
description: "Localiza una incidencia y compara las lecturas anteriores, simultáneas y posteriores."
---

Abre **Incidencias** (`I`) desde la cuadrícula. Si no tienes incidencias reales, [crea una simulación](../simulations/) y pulsa **Simulaciones** para practicar con esta lista.

![Filtros de incidencias y ejemplo de CPU resuelto en la lista de simulaciones](../images/es-lablist.webp)

## Encontrar el evento

Filtra las incidencias reales por VPS, estado, gravedad y periodo. Si no encuentras una que recuerdas, limpia los filtros y comprueba que no estés en Simulaciones. Selecciona la fila para ver el detalle.

| Estado | Interpretación |
|---|---|
| Activa | No se ha confirmado la recuperación. Comprueba la última lectura. |
| Resuelta | Se cumplió la condición de recuperación durante el tiempo exigido. Una incidencia crítica puede estar resuelta. |
| Detenida | Dejó de evaluarse esa regla, por ejemplo al desactivarla. No confirma la recuperación. |
| Reinicio | Se detectó un cambio de arranque. No requiere un evento de recuperación. |

## Reconstruir una incidencia real

1. Revisa la regla, el umbral y el valor extremo. En espacio libre interesa el **mínimo**, no el máximo.
2. Distingue el inicio de la apertura. El tiempo entre ambos puede corresponder al [tiempo sostenido](../alerts/). Pulsa la hora de apertura, escalada o recuperación para mover la gráfica.
3. Elige entre cinco minutos y siete días. Usa `[` y `]` para retroceder y avanzar. Compara las mismas métricas antes y después del evento. Las [lecturas ausentes](../coverage/) no significan actividad cero.
4. Si tenías activado el [histórico de procesos](../process-history/), consulta qué programas se registraron entonces. Un proceso ocupado ahora no explica por sí solo un pico anterior.

Abre el VPS en vivo para comprobar si persiste el problema. Si quieres una segunda opinión, [pide a Carly](../carly/) que separe observaciones de posibles causas. El ejemplo de laboratorio tiene una gráfica fija y no ofrece estas acciones en vivo.
