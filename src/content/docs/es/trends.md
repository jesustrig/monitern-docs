---
title: "¿Pico o tendencia?"
description: "Investiga una subida de CPU tras un despliegue sin atribuirle una causa antes de tiempo."
---

Atlas muestra más CPU media en la [comparativa de 24 horas](../compare/). ¿Ha ralentizado el servicio el despliegue de ayer? La variación por sí sola no responde a esa pregunta.

## Comprobar el momento del cambio

1. Anota la hora y la zona horaria del despliegue. Comprueba si coincide con la separación entre periodos. Si ambos mezclan código antiguo y nuevo, no los presentes como un antes y un después.
2. Comprueba la [cobertura](../coverage/) a ambos lados. Un hueco durante las horas de mayor actividad puede reducir la media observada.
3. Mira la gráfica de CPU. Un pico breve sobre una base estable apunta a una ráfaga. Si sube también la base, comprueba si la demanda se mantuvo alta durante varios intervalos.
4. Consulta el [histórico de procesos](../process-history/) de esas horas. Si subió la carga pero no la CPU, revisa [espera de E/S y presión](../diagnostics/). Que aparezca un proceso al mismo tiempo es una pista, no una prueba.

## Preguntar a Carly por el mismo periodo

Para comparar periodos móviles, copia esta petición y sustituye Atlas por el [nombre que ve Carly](../tools/#nombres-de-servidor-en-carly). Para un despliegue anterior, indica las horas exactas de inicio y fin.

~~~text
Usa solo MoniTern. Compara con trends las últimas 24 h completas de Atlas con las 24 h anteriores. Indica límites exactos y zona horaria, cobertura, medias de CPU y carga y variaciones. Consulta con range los picos de CPU en esos mismos límites. Separa hechos de hipótesis. No uses SSH.
~~~

Carly es opcional. El proveedor del modelo puede recibir las lecturas seleccionadas. [Consulta las herramientas disponibles](../tools/).
