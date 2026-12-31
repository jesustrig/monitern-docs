---
title: "Histórico de procesos"
description: "Consulta resúmenes y capturas sin confundir picos con consumo sostenido."
---

## Investigar un pico anterior

1. En **Procesos**, elige 5 min, 1 h, 6 h, 24 h o 7 días. Pulsa Actualizar para consultar de nuevo los datos guardados. Revisa las horas inicial y final.
2. Ordena por el recurso afectado. Comprueba **Muestras** antes de comparar medias. Solo cuentan las lecturas donde el proceso apareció en la selección.
3. Compara instancias y programas. La gráfica muestra máximos por intervalo de las medias disponibles, no todos los picos instantáneos.
4. Si hay una [incidencia](../incidents/), abre sus procesos y selecciona Captura para comparar antes, durante y después. Puede incluir hasta cinco minutos a cada lado si hay datos.

## ¿Una muestra o carga sostenida?

Un compilador al 210 % en una sola lectura no necesariamente trabajó más que un servicio al 60 % durante diez minutos. Compara el tiempo observado, no solo el porcentaje máximo. La ausencia de filas no demuestra que la tarea terminara. Se guardan procesos destacados, no una auditoría completa.

## Retención y privacidad

El registro local de procesos está activo por defecto. Los resúmenes por minuto se conservan inicialmente 7 días y las capturas de incidencias 30 días. El límite de espacio puede acortar esos plazos. Si la consulta avisa de que solo incluye las últimas 11 000 entradas, elige un periodo menor.

El acceso de [Carly](../tools/) es independiente y está desactivado por defecto. El modo anónimo sustituye nombres por alias. Compartir los nombres puede revelar al proveedor del modelo qué programas ejecuta el servidor.
