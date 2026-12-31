---
title: "Organizar servidores"
description: "Gestiona equipos locales y remotos sin perder su histórico."
---

Pulsa **A → Servidores** dentro del bloque. La lista admite hasta 32 entradas, incluidas las desactivadas. Puedes combinar un equipo local con varios [alias SSH](../ssh/).

![Cuatro servidores de ejemplo con sus controles de edición y alta](../images/es-fleet.webp)

## Añadir o renombrar un servidor

Pulsa **Añadir servidor** o **Editar**. Activa **Este equipo** para el equipo local. Para uno remoto, desmárcalo e indica solo el alias SSH, por ejemplo `atlas-prod`.

Elige un nombre visible único de hasta **64 bytes en UTF-8**. Una letra como `e` ocupa un byte, pero `é` ocupa dos. Un nombre corto como `Atlas` también facilita [identificar el servidor en Carly](../tools/#nombres-de-servidor-en-carly). Acepta el formulario y guarda los ajustes.

![Editor de Atlas con monitorización e histórico activos](../images/es-edit.webp)

:::tip
Para renombrar Atlas, cambia solo el nombre visible. El histórico se identifica por el alias SSH sin distinguir mayúsculas. Cambiar el alias crea una identidad diferente. No reutilices el alias para otro VPS si quieres separar los datos.
:::

## Ordenar el panel

Usa **Subir** y **Bajar** para colocar Atlas, Boreal, Cirrus y Delta en ese orden. En Apariencia elige dos columnas y cuatro servidores por página. Amplía el bloque si hace falta. Si Local también está activo, tendrás cinco equipos. Cambia de página con **[** y **]**.

## Dejar de registrar un equipo

| Acción | Efecto al guardar |
|---|---|
| Desmarcar Incluir en el histórico | Mantiene las lecturas en vivo sin añadir histórico de Atlas. |
| Desmarcar Monitorizar equipo | Conserva la entrada sin conectarse. |
| Quitar servidor | Quita la entrada y conserva el histórico y las claves SSH. |

Para registrar un servidor también debe estar activo el histórico global.
