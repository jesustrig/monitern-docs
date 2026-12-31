---
title: "Informes diarios y semanales"
description: "Prueba un informe local, elige servidores y decide cuándo recurrir a un modelo."
---

Empieza en **Clásico** con la programación desactivada. Puedes comprobar las cifras sin enviar el informe a un modelo ni esperar a la próxima entrega.

## Generar un informe local

1. Abre **Ajustes → Informes**. Elige **Clásico**. Selecciona cada día para las últimas 24 horas o un día de la semana para los últimos siete días. El día elegido fija la entrega, no el comienzo de una semana natural.
2. Selecciona al menos un apartado. Para empezar, incluye CPU, RAM y disco, incidencias, comparación y previsión de disco. Marca al menos un servidor activo con [histórico](../history/) habilitado tanto globalmente como para ese equipo.
3. Guarda los cambios y pulsa **Generar ahora**. El botón utiliza la configuración guardada y se desactiva si tienes cambios pendientes. Busca **Último informe manual**.

![Informe clásico de Atlas con cobertura del 100 % y de Boreal con el 58,3 %](../images/es-digest.webp)

## CPU parecida, datos distintos

En este día simulado, Atlas registró un **35,6 % de CPU media**, **15,7 puntos** más que en el periodo anterior. Boreal registró un **35,8 %**, pero solo se observó el 58,3 % del día. Que falte la comparación no significa que el consumo sea estable. [Revisa ambos periodos](../compare/) antes de ordenar los servidores.

En esta prueba ninguno tiene una [previsión de disco](../forecast/) fiable. Atlas muestra un patrón irregular y Boreal no alcanza 48 horas de observaciones de capacidad. Tener cero incidencias no cubre esos huecos.

## Elegir la modalidad

| Modalidad | Generar ahora | Entrega programada |
|---|---|---|
| Clásico | Cifras locales sin modelo | Resumen fijo sin IA |
| Inteligente | Cifras locales y consulta a Carly | Solicita un resumen al modelo |
| Híbrido | Siempre cifras locales, IA solo si hay señales | Sin aviso si no hay señales |

Inteligente e Híbrido pueden enviar [nombres de servidor](../tools/#nombres-de-servidor-en-carly) y estadísticas al proveedor configurado, incluso en una prueba manual. Consulta [entrega automática](../automation/) para elegir la hora y revisar las señales.
