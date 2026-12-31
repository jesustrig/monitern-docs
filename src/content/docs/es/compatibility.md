---
title: "Comprobar compatibilidad"
description: "Distingue las dependencias locales de las métricas ausentes en el servidor."
---

Abre **Ajustes → Diagnóstico** para descubrir por qué falta una función. Si quieres saber por qué un VPS va lento, abre ese servidor y elige [Diagnóstico](../diagnostics/) en su ficha.

![Herramientas locales y cuatro servidores con compatibilidad completa](../images/es-compat.webp)

## Comprobar el equipo que ejecuta Tern

Pulsa **Volver a comprobar** después de cambiar las herramientas locales. Se comprueba el equipo donde se ejecuta Tern, no los paquetes instalados en el VPS.

| Función | Qué revisar en local |
|---|---|
| Guardar ajustes, registrar procesos y comprobar almacenamiento | Python 3 |
| Monitorización remota | Cliente OpenSSH y un alias de confianza |
| Desbloquear claves protegidas | OpenSSH 8.9 o posterior con restricciones de destino, `ssh-agent`, `ssh-add`, Python 3 y KDialog o Zenity |
| Avisos alternativos | `notify-send`. Tern puede mostrar sus propios [avisos](../notifications/) sin esta herramienta. |

## Comprobar un servidor

Pulsa **Detalles** junto al servidor. El estado refleja la última lectura. **Completa** indica que el recolector encontró las herramientas, no que el VPS esté sano. **Parcial** significa que aún puedes utilizar parte de las lecturas.

| Herramienta ausente en el sistema monitorizado | Consecuencia |
|---|---|
| `ip` | Puede faltar la dirección IP aunque funcionen los contadores de red. |
| `df` | Falta la ocupación raíz. Comprueba si `df -kP /` funciona con la cuenta del monitor. |
| `ps` | Falta la lista de procesos. Revisa `ps` y los permisos de `/proc`. |
| `getconf` | Faltan tasas por proceso. Comprueba `getconf CLK_TCK`. |

Tras corregir el servidor, vuelve al monitor y pulsa **R** para pedir otra lectura. Un recolector incompatible, una clave bloqueada y un error local son situaciones distintas de una caída. [Buscar por síntoma](../help/).

## Copiar diagnóstico

**Copiar diagnóstico** incluye la versión del plugin, las comprobaciones locales y el estado de cada servidor numerado. Omite nombres de servidores, direcciones y rutas. Revisa igualmente el texto. Una captura de esta pantalla sí muestra los nombres. [Privacidad y permisos](../privacy/).
