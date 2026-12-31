---
title: "Claves protegidas"
description: "Desbloquea claves privadas cifradas con un agente SSH temporal."
---

Usa este procedimiento si tu clave privada local está cifrada con una passphrase. No sirve para guardar la contraseña de la cuenta remota.

## Antes de desbloquear

- Verifica la [clave de servidor](../ssh/) de **cada** destino. El agente privado usa `~/.ssh/known_hosts` para limitar dónde se puede utilizar la clave.
- Necesitas OpenSSH 8.9 o posterior con restricciones por destino, `ssh-agent`, `ssh-add`, Python 3 y KDialog o Zenity en una sesión gráfica. Revísalo en **Ajustes → Diagnóstico**.
- Conserva juntas la clave privada `~/.ssh/id_atlas` y su pública correspondiente `~/.ssh/id_atlas.pub`.

## Configurar Atlas

![Ajustes de autenticación con OpenSSH y ocho horas de desbloqueo](../images/es-auth.webp)

La captura muestra el estado inicial con OpenSSH, antes de elegir una clave protegida.

1. En **Ajustes → Autenticación**, edita Atlas. Escribe **id_atlas** en **Clave protegida**, sin directorio ni `.pub`. Guarda.
2. En la cuadrícula, pulsa **Desbloquear** en Atlas. Revisa los destinos del diálogo del sistema. Cancela si alguno no es el esperado.
3. Introduce la passphrase en el diálogo del sistema. Espera a recibir lecturas. Pulsa **Bloquear** para terminar el acceso antes de tiempo.

:::caution
El diálogo local entrega la passphrase a OpenSSH. Nunca la pegues en un campo de MoniTern, servers.json, un informe de error o Carly. El plugin no reenvía el agente al VPS.
:::

## Claves compartidas y caducidad

Si Atlas y Boreal usan `id_atlas`, comparten un agente temporal. Bloquear la clave afecta a ambos. Usa claves distintas si necesitas controlar el acceso por separado.

La duración inicial es de ocho horas. Cambiarla vuelve a bloquear todas las claves protegidas. Cuando caduque, desbloquea de nuevo el grupo. Bloqueado no significa caído.
