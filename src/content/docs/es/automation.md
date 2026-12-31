---
title: "Automatizar la entrega"
description: "Programa un resumen, interpreta las señales del modo híbrido y revisa una entrega ausente."
---

Para una revisión diaria a las 09:00, usa un informe clásico. Para una revisión semanal solo cuando algo requiera atención, elige Híbrido y un día de la semana. Ambos usan la misma programación de MoniTern. Al cambiarla sustituyes el plan anterior.

## Configurar una entrega

1. Prueba primero el [informe manual](../reports/). En **Ajustes → Informes**, elige modalidad, frecuencia, hora local y minuto.
2. Activa **Programar con Carly**, guarda y comprueba la próxima ejecución. Los controles usan la hora local de la ventana de Tern. El estado muestra **UTC**.
3. Mantén abiertos MoniTern y una ventana de Tern antes y durante la entrega. La ventana prepara el resumen hasta diez minutos antes. No cuentes con que el daemon por sí solo recupere un envío perdido.

![Informe clásico diario a las 15:00 locales con próxima ejecución a las 14:00 UTC](../images/es-schedule.webp)

En este ejemplo, las 15:00 locales y las 14:00 UTC son el mismo instante. Comprueba el desfase de la fecha programada, sobre todo cerca de un cambio de hora.

## ¿Cuándo usa IA el modo híbrido?

Una sola señal en un servidor seleccionado basta para solicitar un resumen del informe. Estas comprobaciones son independientes de los [umbrales de alerta en vivo](../alerts/).

| Apartado | Señal |
|---|---|
| Siempre | Cobertura actual inferior al 70 % o ausencia de muestras |
| Métricas o comparación | Falta un valor actual de CPU, RAM o disco raíz |
| Métricas | Media de CPU ≥ 80 %, RAM ≥ 85 % o disco raíz ≥ 80 % |
| Incidencias | Al menos una incidencia en el informe |
| Comparación | Aumento de al menos 10 puntos de CPU, RAM u ocupación del disco raíz |
| Previsión | La proyección sitúa el 90 % de uso o el agotamiento en 30 días o menos |

En el [ejemplo de Atlas y Boreal](../reports/), Boreal por sí solo activa el modo híbrido por falta de cobertura. Desactivar la comparación no suprime esa señal.

## Si no llega el informe

- Revisa la última y la próxima ejecución en Informes. Una ejecución híbrida sin aviso puede ser normal. No certifica que todo esté bien. Verifica las lecturas con un informe manual.
- Busca una tarea en pausa en **Carly → Programado**. Reanúdala para aplicar cambios pendientes. Si la borraste en Carly, desactiva la programación en MoniTern, guarda, vuelve a activarla y guarda de nuevo.
- Para detener la entrega, desactiva la programación y guarda. Esto no pausa la monitorización. Las [ventanas de mantenimiento](../maintenance/) silencian los avisos de incidencias, no la programación de informes.
