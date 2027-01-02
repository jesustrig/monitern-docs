---
title: "Actualizar o desinstalar"
description: "Protege el histórico antes de sustituir el plugin."
---

## Hacer una copia de seguridad

[MoniTern 1.0.2](https://github.com/jesustrig/monitern/releases/tag/v1.0.2) corrige el primer arranque y el guardado del histórico en Tern 1.0.8. También es compatible con Tern 1.0.7. No necesitas migrar datos, pero la actualización no recupera muestras que nunca llegaron a guardarse.

1. Pausa el monitor. En **Ajustes → Almacenamiento**, guarda el lote pendiente. Cierra todos los bloques de MoniTern antes de copiar archivos.
2. Copia el directorio de datos completo, no solo servers.json. La ruta habitual en Linux es `~/.local/state/tern/plugin-data/monitern/`. Si Tern usa otro directorio de estado, busca allí `plugin-data/monitern`.
3. Protege la copia. Puede incluir alias de servidor, bases de datos y muestras pendientes. Guarda aparte los cambios locales que hayas hecho al código del plugin.

## Sustituir el código

Descarga y verifica el [paquete de la versión estable](../install/#instalar-la-versión-estable). Extráelo, pero omite el comando de primera instalación. Ejecuta estos comandos desde la carpeta que contiene el directorio `monitern` extraído.

~~~sh
tern plugin install ./monitern --force && tern plugin list
~~~

La opción `--force` reemplaza el código instalado. Comprueba el estado `ready`, abre el bloque y verifica los nombres y el histórico. Puede que tengas que desbloquear las claves otra vez.

## Volver a la 1.0.0

Cierra los bloques. Descarga la [release 1.0.0](https://github.com/jesustrig/monitern/releases/tag/v1.0.0) y su suma en otra carpeta vacía. Verifica y extrae esa versión y repite la sustitución anterior. Reinstalar el código no recupera datos eliminados.

## Desinstalar

Desactiva los informes programados en **Ajustes → Informes**. Comprueba en Carly que no quedan tareas de MoniTern, cierra los bloques y ejecuta `tern plugin remove monitern`. Tern conserva el directorio de datos locales.
