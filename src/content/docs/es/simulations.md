---
title: "Laboratorio de simulaciones"
description: "Practica cómo abrir un aviso e interpretar su gráfica sin conectar con un VPS."
---

El laboratorio genera cinco minutos de lecturas ficticias al instante. No abre conexiones SSH, no modifica los umbrales ni genera carga en un servidor real. La monitorización que ya tengas activa sigue funcionando por separado.

## Probar el ciclo completo de CPU

1. Entra en **Ajustes → Alertas → Laboratorio** y elige **Ciclo completo de CPU**.
2. Pulsa **Simular**. Cambia a otra aplicación antes de cinco segundos para ver la notificación de escritorio.
3. Haz clic en el aviso. A diferencia de la [notificación de prueba](../notifications/), se abre una gráfica, no un servidor en vivo.

![Notificación de KDE para el ciclo simulado de CPU](../images/es-simulate.webp)

## Leer los dos escalones de la gráfica

![La CPU simulada sube al 90 %, alcanza el 99 % y se recupera a los 90 segundos](../images/es-opensimulate.webp)

El primer escalón llega al **90 %**, por encima del umbral ficticio del 85 %. A los **45 segundos** sube al **99 %** y la incidencia pasa a crítica. A los **90 segundos** se recupera. Por eso la lista muestra una incidencia resuelta cuya gravedad máxima fue crítica.

Son eventos predefinidos, no una ejecución de tus [reglas de alerta](../alerts/). Las horas corresponden al pasado porque todo el ciclo está listo para consultarlo al pulsar el aviso.

## Otros cinco escenarios

| Escenario | Qué observar |
|---|---|
| CPU elevada | Un aviso sin escalada. |
| Memoria agotada | Un pico de RAM en vez de CPU. |
| Disco lleno | La ocupación del disco, no la velocidad de escritura. |
| Desconexión SSH | Un hueco en las lecturas, no una caída a cero. |
| Reinicio | Un reinicio y un hueco breve antes de que vuelva la actividad de CPU. |

## Volver a abrir o borrar ejemplos

¿Se te escapó el aviso? Elige **Incidencias → Simulaciones** o **Ver simulaciones** en el laboratorio. Abre una fila para recuperar la gráfica. Pulsa **Incidencias reales** para regresar.

El laboratorio conserva los **50** ejemplos más recientes. **Borrar simulaciones** elimina todos los ejemplos guardados sin borrar las [incidencias reales](../incidents/). Un aviso antiguo no puede recuperar un ejemplo eliminado.
