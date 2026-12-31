---
title: "Previsión de disco"
description: "Estima cuándo podría llegar al 90 % o quedarse sin espacio el sistema de archivos raíz."
---

Abre **Atlas → Histórico → 24 h → Comparar**. Busca **Previsión del disco /** debajo de la tabla. Si no aparece, comprueba que los discos estén visibles en [Apariencia](../appearance/). La previsión corresponde al sistema de archivos raíz `/`, no al conjunto de volúmenes montados.

![Previsión de Atlas con 20 GiB disponibles y un consumo de 2 GiB diarios](../images/es-compare1.webp)

## ¿Cinco días o diez?

En la simulación, Atlas tiene un disco raíz de 100 GiB. La última lectura indica 80 GiB usados y 20 GiB disponibles. El espacio disponible disminuye a razón de 2 GiB al día. La previsión parte de esa lectura, no de la media del 78,99 % que aparece en la tabla.

- **90 % ocupado**. Faltan 10 GiB para llegar a 90 GiB usados. A 2 GiB diarios, serían **5 días**.
- **Espacio agotado**. 20 GiB disponibles divididos entre 2 GiB al día dan **10 días**. Usa el espacio disponible porque puede haber bloques reservados.

El 90 % es una referencia fija de la proyección. No modifica tus [reglas de alerta](../alerts/). Comprueba la hora de la lectura. Si el servidor está desconectado, la estimación es histórica.

## Cómo se estima el ritmo

MoniTern usa hasta siete días de bloques cerrados de tres horas. Compara el espacio disponible entre pares de bloques y toma la mediana de los ritmos de cambio. Así reduce el peso de una lectura aislada. La última lectura de capacidad sirve de punto de partida.

Cambiar el periodo de comparación no cambia ese cálculo. La cobertura bajo la tabla pertenece a la previsión, no a los dos periodos comparados. La velocidad de escritura no es el ritmo de crecimiento: sobrescribir un archivo puede generar tráfico de disco sin ocupar más espacio.

## ¿Por qué no hay proyección?

| Situación | Qué comprobar |
|---|---|
| Sin histórico de capacidad | Comprueba las lecturas del disco raíz y el registro histórico. |
| Histórico corto o cambio de capacidad | Necesitas al menos 48 horas observadas con la capacidad actual. El bloque de tres horas en curso todavía no cuenta. |
| Huecos | Se exigen al menos un 70 % de cobertura y 48 horas observadas. Revisa si faltan bloques recientes. |
| Lectura antigua | La última lectura de capacidad tiene más de seis horas. Revisa la conexión y el registro. |
| Uso estable o decreciente | No hay crecimiento sostenido para estimar una fecha. Un cambio fiable inferior a 0,05 GiB diarios en cualquier sentido se considera estable. |
| Crecimiento irregular | Busca limpiezas o archivos temporales grandes. Vuelve a consultar cuando se estabilice el patrón. |

:::caution
Que no haya proyección no significa que sobre espacio. Si queda poco, revisa el volumen ahora en lugar de esperar a que aparezca una fecha.
:::
