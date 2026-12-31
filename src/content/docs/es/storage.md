---
title: "Almacenamiento y copias"
description: "Revisa las muestras pendientes, comprueba SQLite y protege el histórico antes de reducir la retención."
---

Abre **Ajustes → Almacenamiento** para revisar los archivos locales de todos los servidores. Estas cifras corresponden al equipo donde se ejecuta Tern, no al espacio libre del VPS. Para eso consulta la [previsión de disco](../forecast/).

![Almacenamiento tras guardar el lote pendiente y superar la comprobación de SQLite](../images/es-storage.webp)

## ¿Es un problema tener un lote pendiente?

Por sí solo, no. Por defecto MoniTern toma muestras cada dos segundos y guarda un lote cada 15 segundos. La cola contiene datos pendientes de importar. El tamaño mostrado como 0,00 MiB está redondeado.

1. Pulsa **Actualizar** para consultar los tamaños actuales.
2. Pulsa **Guardar lote** para enviar las lecturas en memoria a la cola de importación. Mantén abiertos el bloque y una ventana de Tern. Vuelve a actualizar tras un intervalo de guardado.
3. Si la cola sigue creciendo, comprueba el espacio local, los permisos de escritura y la [disponibilidad de Python 3](../compatibility/). Cuando se llena la cola de métricas se suspende el registro de muestras nuevas. No borres la cola para quitar el aviso.

## Comprobar la base de datos

Pulsa **Comprobar**. SQLite ejecuta `quick_check` en modo de solo lectura sobre `metrics.sqlite3` y, si existe, `processes.sqlite3`. Superar la prueba no garantiza una [cobertura](../coverage/) completa. La comprobación no repara archivos ni recupera huecos.

Si no se puede abrir la base, revisa los permisos y si ya se ha guardado histórico. Si SQLite detecta errores de integridad, detén las escrituras y conserva el directorio original antes de [pedir ayuda](../help/).

## Retención y límites

![Registro local con retención, intervalo de guardado y límite de cola](../images/es-history.webp)

| Ajustes → Histórico | Inicial | Rango |
|---|---:|---:|
| Métricas e incidencias cerradas | 365 días | 1–365 días |
| Resúmenes de procesos por minuto | 7 días | 1–30 días |
| Capturas de procesos en incidencias | 30 días | 1–365 días |
| Espacio para procesos | 256 MiB | 8–4096 MiB |
| Cola de métricas | 128 MiB | 1–1024 MiB |
| Guardado por lotes | 15 s | 1–60 s |

Las incidencias activas se conservan. El límite de procesos retira primero los resúmenes más antiguos y cuenta con una cola aparte de hasta 16 MiB. Desactivar el registro conserva los datos existentes.

:::caution
Antes de reducir la retención o el espacio para procesos, pausa el monitor, guarda el lote, deja terminar la importación y cierra todos los bloques de MoniTern. [Copia el directorio de datos completo](../update/#hacer-una-copia-de-seguridad), incluidas las colas y los archivos auxiliares de SQLite. Ampliar el límite después no recupera lo eliminado.
:::
