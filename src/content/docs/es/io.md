---
title: "Espacio y actividad de disco"
description: "Distingue capacidad, latencia y velocidad de transferencia."
---

## ¿Cuánto espacio queda?

Completa muestra los puntos de montaje detectados. Las demás vistas de cuadrícula muestran el primero si los discos están visibles. Lee la etiqueta antes de atribuir el valor a todo el almacenamiento. Un volumen con 85 GiB usados de 100 GiB está al 85 % aunque esté inactivo. Consulta el espacio libre indicado porque puede haber bloques reservados.

## ¿El almacenamiento ralentiza el servidor?

Las gráficas de lectura y escritura muestran bytes por segundo. Miden actividad de los dispositivos, no el aumento de espacio ocupado. Sobrescribir un archivo puede generar escrituras sin aumentar su tamaño.

| Métrica | Interpretación |
|---|---|
| IOPS | Operaciones completadas por segundo. |
| Latencia | Milisegundos medios por operación completada. Sin operaciones no hay muestra de latencia. |
| Cola / en curso | Trabajo pendiente medio frente a solicitudes en el instante de lectura. |
| Mayor actividad | Tiempo ocupado del dispositivo más activo, no la suma de todos los discos. |

Ejemplo: 1024 lecturas por segundo de 4 KiB producen 4 MiB/s. Cuatro lecturas de 1 MiB por segundo dan el mismo caudal. Compara la latencia, la cola y la presión de E/S con tus valores habituales antes de concluir que el disco está saturado.

[Consultar la previsión de disco](../forecast/)
