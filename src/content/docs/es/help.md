---
title: "Diagnóstico y soporte"
description: "Localiza la siguiente comprobación para problemas de configuración, conexión, histórico y avisos."
---

Empieza en **Ajustes → Diagnóstico**. Si varios servidores dejaron de actualizarse al mismo tiempo, revisa primero el monitor y las herramientas locales. Si solo afecta a uno, abre sus detalles.

## Faltan datos

| Síntoma | Qué comprobar |
|---|---|
| Todas las tarjetas se han detenido | Comprueba si el monitor está en pausa. Solo en ese caso, reanuda con **P**. Pulsa **R** para actualizar. |
| Clave bloqueada | [Desbloquea la clave](../keys/) y revisa la duración de la autorización. No demuestra una caída. |
| SSH solo funciona en una terminal | Prueba la [conexión no interactiva](../connection/). Si cambió la clave de servidor, verifícala por otra vía. |
| Falta una métrica | Comprueba la [compatibilidad](../compatibility/) y los campos ocultos en [Apariencia](../appearance/). Un dato ausente no equivale a cero. |
| Hay lecturas en vivo pero no histórico | Comprueba el registro global y del servidor y después la [cola pendiente](../storage/). Espera al primer lote. |
| Falta la variación o la estimación de disco | Revisa [ambos periodos](../compare/) y los [requisitos de la previsión](../forecast/), que son distintos. |

## No puedo guardar los ajustes

- Si el archivo cambió con Ajustes abierto, anota tus cambios, descarta el borrador y vuelve a abrir Ajustes. Compara los valores actuales antes de guardar. MoniTern tampoco sobrescribe enlaces simbólicos.
- Si Ajustes no abre, usa la [paleta de comandos](../advanced/) para revisar la sintaxis JSON, nombres o destinos repetidos, rangos y tamaño del archivo. No borres el directorio de datos.
- Si la configuración es válida, comprueba Python 3, permisos del directorio y espacio libre en el equipo que ejecuta Tern.

## No ha llegado un aviso

Para una alerta, revisa las [incidencias reales](../incidents/) y el [mantenimiento](../maintenance/) antes de [probar la entrega](../notifications/). La prueba omite los silencios. Si esperabas un informe, revisa la [próxima ejecución de Carly y las señales del modo híbrido](../automation/).

## Seguridad y proyecto

Para [comunicar un error](https://github.com/jesustrig/monitern/issues), incluye versiones de Tern y MoniTern, sistema operativo, pasos, resultado esperado y observado, y si afecta a uno o a todos los equipos. Revisa el [diagnóstico copiado](../compatibility/) antes de publicarlo. Consulta las correcciones del [historial de versiones](https://github.com/jesustrig/monitern/releases).

:::caution
No adjuntes claves SSH, configuración real, bases de datos ni capturas sin revisar. Si sospechas de una vulnerabilidad, sigue el [procedimiento privado de seguridad](https://github.com/jesustrig/monitern/blob/main/SECURITY.md).
:::
