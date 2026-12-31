---
title: "Instancias y programas"
description: "Compara un PID con el consumo conjunto de un programa."
---

Abre **Atlas → Procesos → En vivo**. Ordena por CPU, RSS, lectura o escritura. Selecciona una fila para seguirla en las gráficas superiores con hasta cinco minutos de lecturas disponibles.

## ¿Qué proceso consume más CPU?

![Instancias ordenadas por CPU con nginx por encima de dos procesos postgres](../images/es-instances.webp)

En la simulación, **nginx** encabeza la lista con el 22 %. Las dos instancias de postgres consumen el 15 % y el 8 %. Cada PID identifica un proceso en ese momento. Tras terminar, su número puede reutilizarse.

## ¿Qué programa consume más CPU?

![Vista agrupada con postgres en primer lugar y dos instancias](../images/es-program.webp)

Pulsa **Por programa**. Ahora gana **postgres** con el 23 % porque MoniTern suma ambas instancias. El recuento indica instancias, no conexiones, contenedores ni sesiones de usuario. Dos programas distintos pueden compartir un nombre corto.

## Cómo leer una fila

- **CPU**. El 100 % equivale a un hilo lógico. En ocho hilos, el 300 % equivale a unos tres hilos o el 37,5 % de la capacidad total, no al 300 % del equipo.
- **RSS**. Memoria residente en MiB. Una página compartida puede contarse en varios procesos. La suma no representa memoria física exclusiva.
- **Lectura y escritura**. Velocidades en KiB/s. Una raya indica que falta el dato, a veces por permisos. No ordenes los valores ausentes como si fueran cero.
- **Estado**. R indica ejecución o disponibilidad para ejecutar, S espera interrumpible, D espera no interrumpible y Z un proceso terminado cuyo padre aún no ha recogido su estado. Un proceso en espera pudo usar CPU durante el intervalo.

[Averiguar qué se ejecutaba antes](../process-history/)
