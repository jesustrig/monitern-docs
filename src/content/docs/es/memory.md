---
title: "RAM, caché y swap"
description: "Interpreta la RAM de Linux con la memoria disponible y la presión."
---

MoniTern calcula la RAM utilizada como **total menos disponible**. En la [vista Completa](../views/) Atlas tiene unos 8 GiB en total y 3 GiB disponibles. Usa unos 5 GiB, aunque queda menos de 1 GiB totalmente libre.

## Libre frente a disponible

- **Libre** es la RAM que no está en uso.
- **Disponible** estima cuánta RAM puede entregar Linux a nuevas tareas sin intercambiar páginas, incluida memoria recuperable.
- La **caché** acelera el acceso a datos. No la sumes a la memoria disponible porque pueden solaparse.

## ¿Es preocupante que se use la swap?

El uso de swap es una cantidad, no una velocidad de transferencia. Pueden quedar páginas allí tras un periodo intenso. «Sin configurar» significa que no hay capacidad de intercambio, no que esté vacía.

Si la RAM disponible sigue bajando, revisa el PSI de memoria en [Diagnóstico](../diagnostics/). Después ordena los [procesos](../processes/) por RSS y compara varias lecturas. Una lectura alta no demuestra una fuga.
