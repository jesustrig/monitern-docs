---
title: "Leer el histórico"
description: "Elige un periodo y distingue las medias, los picos y los últimos valores disponibles."
---

Para investigar lo ocurrido desde ayer, abre un servidor, pulsa **Histórico → 24 h** y comprueba las horas. Son 24 horas móviles, no el día natural anterior. Para ver varios equipos a la vez, elige el periodo sobre la cuadrícula.

![Histórico de Atlas con media y pico de CPU, memoria, disco y transferencias](../images/es-history1.webp)

*Tern con datos simulados. Usaremos Atlas como ejemplo en esta sección.*

## Elegir el periodo

| Pregunta | Periodo | Comparar |
|---|---|---|
| ¿Fue una ráfaga breve? | 1, 5, 15 min | No |
| ¿Qué cambió tras el despliegue? | 1 h, 6 h | Sí |
| ¿Crece el consumo con el tiempo? | 24 h, 7 días, 30 días | Sí |
| ¿Cuál fue el patrón a largo plazo? | 1 año | No |

## Leer la gráfica en tres pasos

1. Mira las horas y los **intervalos con datos**. Elegir un periodo largo no garantiza que esté completo. [Revisa la cobertura](../coverage/) antes de sacar conclusiones.
2. Compara las líneas de media y pico de CPU. Cada punto resume un intervalo. Un pico alto con una media baja apunta a una ráfaga breve. El mínimo, la media y el máximo de la cabecera resumen el periodo seleccionado.
3. Lee las otras leyendas por separado. RAM, disco, red y E/S muestran el valor del último intervalo disponible de cada métrica, no su media diaria. Esos intervalos pueden ser distintos.

Pulsa **General** para volver al detalle en directo o **En vivo** en la cuadrícula. Consultar el histórico no pausa la recopilación.

## Comparar periodos

Abre el servidor, elige un periodo compatible y pulsa **Comparar**. [Lee las columnas Anterior y Actual](../compare/) antes de interpretar el cambio.

## Prever el espacio libre

La [previsión del disco raíz](../forecast/) utiliza su propio periodo de observación. Elegir 1 h no extrapola una hora de escrituras.
