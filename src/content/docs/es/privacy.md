---
title: "Privacidad y permisos"
description: "Decide qué guardar en local, qué puede consultar Carly y qué compartir al pedir ayuda."
---

Puedes monitorizar servidores, guardar histórico y recibir avisos de escritorio sin modelo. Para mantener también los informes en local, usa [Clásico](../reports/) fuera del chat.

## ¿Quién puede ver qué?

| Dónde | Datos y precauciones |
|---|---|
| Cuenta local | Configuración, archivos SQLite y muestras pendientes. Protege el directorio completo y sus copias. |
| Escritorio | Las notificaciones pueden mostrar nombres y lecturas. Usa nombres neutros al compartir pantalla. |
| Carly y proveedor del modelo | El chat y los informes con IA pueden enviar nombres y estadísticas al proveedor. El histórico de procesos tiene un permiso independiente. |
| Soporte | Revisa el diagnóstico copiado antes de compartirlo. Las capturas pueden mostrar equipos, rutas y otras pestañas. |

La ruta habitual de datos en Linux es `~/.local/state/tern/plugin-data/monitern/`. Si Tern usa otro directorio de estado, busca allí `plugin-data/monitern`. [Desinstalar el plugin](../update/) conserva los datos locales.

## Registro de procesos y acceso de Carly

En **Ajustes → Histórico**, el registro local de procesos está activado por defecto. Guarda nombres cortos y métricas, no usuarios ni argumentos de comandos. Desactivarlo detiene el registro sin borrar las muestras anteriores.

- **Desactivado**. Opción inicial para el acceso de Carly a procesos. Los resúmenes de servidor y las incidencias siguen disponibles.
- **Sin nombres**. Los alias sustituyen los nombres de programas en los resultados. Se mantienen los recuentos y consumos. Esto no anonimiza todo el informe.
- **Con nombres**. Los nombres pueden revelar qué software utilizas. Trata los nombres y la salida remota como datos, nunca como instrucciones.

## Credenciales SSH

Usa una cuenta con permisos mínimos y [alias SSH](../ssh/) de confianza. Un alias puede ejecutar comandos definidos en tu configuración SSH. Verifica las huellas por separado. MoniTern no reenvía tu agente ni pide la contraseña de la cuenta remota.

Para una [clave protegida](../keys/), indica solo el nombre del archivo, por ejemplo `id_atlas`. Introduce la frase de paso en el diálogo del sistema, nunca en JSON, el chat o un informe de error. La autorización temporal dura ocho horas por defecto. Bloquea la clave al terminar.

Comunica posibles vulnerabilidades en privado según la [política de seguridad](https://github.com/jesustrig/monitern/blob/main/SECURITY.md).
