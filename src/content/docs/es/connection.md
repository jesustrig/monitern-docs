---
title: "Problemas de conexión"
description: "Distingue problemas de autenticación, conexión y recopilación."
---

Abre **Ajustes → Diagnóstico**. Comprueba las herramientas locales y después el detalle del servidor afectado.

| Estado | Qué comprobar |
|---|---|
| Conectando | Espera una lectura completa antes de diagnosticar un fallo. |
| Bloqueado | Revisa [caducidad y claves compartidas](../keys/). |
| Desbloqueando | Busca el diálogo del sistema que solicita la frase de paso. |
| Revisa la autenticación | Comprueba la cuenta, la clave pública y la identidad seleccionada. |
| Sin conexión | Comprueba el dominio, puerto, VPN y huella del servidor. |
| Parcial | Abre [Detalles](../compatibility/) para saber qué lecturas dependen de la herramienta ausente. |
| Recolector incompatible | Verifica Linux, `/proc`, `sh` y `awk` en el destino. Si aparece **Incompatible · falta** seguido del nombre de una herramienta, empieza por ella. |
| Error local | Revisa las [dependencias locales](../compatibility/) antes de asumir una caída. |

## SSH funciona en la terminal pero el bloque falla

Si usas la autenticación habitual de OpenSSH, prueba una conexión independiente y no interactiva desde la misma cuenta local:

~~~sh
ssh -T -o BatchMode=yes -o StrictHostKeyChecking=yes -o ControlPath=none -o ForwardAgent=no atlas-prod true
~~~

Una terminal normal puede pedir datos o reutilizar una conexión abierta. Este comando no hace ninguna de esas dos cosas. Tampoco prueba el agente privado que MoniTern crea para una clave protegida. En ese caso revisa el [desbloqueo](../keys/) dentro de Tern.

:::caution
Si cambia la identidad del servidor, detente y confirma la nueva huella por otra vía. No desactives la verificación.
:::

Tras corregir la causa, pulsa **R**. Si editaste servers.json, pulsa primero **C**. Si persiste el problema, [prepara una consulta de soporte](../help/).
