---
title: "Tráfico de red"
description: "Lee la entrada y la salida desde el punto de vista del servidor."
---

Abre la vista Completa y localiza el nombre de la interfaz. Los valores corresponden a esa interfaz, no solo a la conexión SSH ni a una aplicación concreta.

- **Entrada**: bytes recibidos por el servidor, por ejemplo un archivo que subes desde tu portátil.
- **Salida**: bytes enviados por el servidor, por ejemplo una copia de seguridad que descargas al portátil.

## Velocidad, pico y total

La velocidad actual se calcula entre lecturas. El pico procede de la serie reciente. El total es el contador de la interfaz y puede reiniciarse al arrancar el sistema o recrear la interfaz. No es el contador mensual de facturación del proveedor.

Una velocidad sostenida de **10 MiB/s** durante un minuto transfiere **600 MiB** y equivale a unos **84 Mbit/s**. Un solo pico a esa velocidad no permite deducir el volumen transferido. Comprueba la duración y la [cobertura](../coverage/) antes de estimarlo.
