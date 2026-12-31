---
title: "Comparar dos periodos"
description: "Lee dos periodos consecutivos y descubre por qué puede faltar la variación."
---

Abre **Atlas → Histórico → 24 h → Comparar**. La columna Anterior cubre las primeras 24 horas y Actual, las 24 horas siguientes. Los límites se ajustan a intervalos completos. Por eso pueden quedar fuera los últimos minutos.

![Atlas con cobertura completa en ambos periodos y una subida de CPU de 15,76 puntos](../images/es-compare1.webp)

## ¿Qué cambió en Atlas?

En esta simulación, la CPU media pasó del **19,91 % al 35,67 %**. La diferencia es de **15,76 puntos porcentuales**, no un aumento relativo del 15,76 %. También subió la carga, mientras que la velocidad media de escritura apenas cambió. La tabla muestra medias observadas, no picos.

CPU, RAM y ocupación del disco raíz varían en puntos. La carga usa la media de un minuto, no la carga por hilo. La escritura se expresa en MiB/s. MoniTern resta las medias antes de redondear, por lo que la última cifra puede diferir del cálculo manual.

## ¿Por qué aparece una raya en Boreal?

![Boreal muestra medias sin variaciones con coberturas del 28,5 % y el 58,3 %](../images/es-compare2.webp)

Hay observaciones en ambas columnas, pero falta tiempo registrado. Para calcular la variación, MoniTern exige **al menos un 70 % de cobertura estimada de esa métrica en cada periodo**. Una raya no significa que el valor se haya mantenido estable.

Por ejemplo, con un 80 % del tiempo observado y lecturas de CPU en el 75 % de las muestras, la cobertura estimada de CPU es 0,80 × 0,75 = 60 %. Aunque haya datos suficientes para RAM, no los habrá para CPU. [Cómo revisar los huecos](../coverage/).

## ¿Qué horas utiliza Comparar?

| Periodo elegido | Cierre alineado cada |
|---|---|
| 1 h, 6 h | 30 s |
| 24 h | 5 min |
| 7 días | 30 min |
| 30 días | 1 h |

Por ejemplo, a las 14:14 la comparación de 24 h termina a las 14:10. Comprueba los límites impresos antes de contrastarla con una lectura en vivo o una respuesta de Carly. Si no aparece Comparar, abre un servidor, comprueba el registro y selecciona un periodo compatible.
