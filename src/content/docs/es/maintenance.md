---
title: "Silencios y mantenimiento"
description: "Silencia avisos reales de uno o todos los VPS sin pausar la monitorización."
---

Si vas a reiniciar Atlas, silencia **solo Atlas**. MoniTern sigue registrando incidencias mientras el monitor está en marcha. Pausarlo interrumpiría la recogida de las lecturas que quizá necesites después.

:::caution
El mantenimiento silencia los avisos reales, **incluidos los críticos**. Las notificaciones de prueba y las simulaciones siguen llegando.
:::

## Silenciar un servidor ahora

1. Abre **Ajustes → Mantenimiento → Nuevo intervalo**. Cambia **Todos los servidores** por Atlas.
2. Mantén el inicio en **Ahora** y elige una duración, por ejemplo 15 minutos. Comprueba la hora de fin.
3. Pulsa **Silenciar ahora**. Se aplica al instante sin guardar los ajustes. Verifica el alcance en **En curso**.

![Silencio de una hora para todos los servidores del laboratorio aislado, con botón Finalizar](../images/es-quiet.webp)

*La captura muestra un silencio global. Usa ese ámbito solo si el trabajo afecta a todos los equipos.*

## Programar una ventana

En lugar de **Ahora**, elige una fecha. Selecciona la hora local, los minutos (00, 15, 30 o 45) y la duración, entre 5 minutos y 24 horas. Revisa las dos horas antes de pulsar **Programar**. Cada intervalo se aplica una sola vez.

## ¿Por qué sigue silenciado Atlas?

Hay una ventana global de 02:00 a 03:00 y otra para Atlas de 02:45 a 03:30. Los demás servidores vuelven a notificar a las 03:00. Atlas sigue silenciado hasta las **03:30**. Finalizar solo un intervalo no cancela el otro.

Usa **Cancelar** para una ventana futura o **Finalizar** para una activa. Tras el trabajo revisa las [incidencias](../incidents/) de ese servidor y periodo en vez de esperar a recibir los avisos anteriores.
