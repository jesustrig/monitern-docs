---
title: "Presión de recursos"
description: "Interpreta tiempo de CPU, virtualización, PSI de Linux y colas de disco."
---

Abre un servidor y pulsa **Diagnóstico**. Esta vista ayuda a entender dónde pasan el tiempo las tareas. **Ajustes → Diagnóstico**, en cambio, comprueba herramientas y compatibilidad.

![Diagnóstico de Atlas con CPU, PSI, latencia e IOPS](../images/es-diagnosis.webp)

## ¿En qué se fue el tiempo de CPU?

- **Usuario y sistema**. Código de aplicaciones frente a trabajo del núcleo, incluidas las interrupciones en la lectura de sistema.
- **I/O wait**. Tiempo que Linux contabiliza como CPU inactiva mientras había E/S pendiente. Compáralo con la latencia y las tareas bloqueadas. No mide la utilización del disco.
- **Steal**. Tiempo que una CPU virtual esperó mientras el hipervisor ejecutaba otro trabajo. Los picos repetidos pueden sugerir contención. Un cero no descarta todos los límites del host.

## ¿Qué mide PSI?

PSI mide la proporción de tiempo en que un recurso retrasó tareas. **Some** indica que al menos una tarea esperaba. **Full** indica que todas las tareas no ociosas estaban bloqueadas a la vez. MoniTern muestra bloqueo total para memoria y E/S, no para CPU.

En esta simulación, un PSI de CPU del 5 % equivale a unos 50 ms por segundo con al menos una tarea esperando. No significa un 5 % de uso de CPU. Busca presión sostenida junto con colas crecientes, tareas bloqueadas y latencias mayores. Una lectura ausente no equivale a cero.

[Interpretar la actividad del disco](../io/)
