---
title: Herramientas de consulta
description: Carly elige la herramienta según tu pregunta. No hace falta escribir estos nombres en el chat.
---

Carly elige la herramienta según tu pregunta. No hace falta escribir estos nombres en el chat.

## Nombres de servidor en Carly

Pregunta a Carly: **«Usa solo el resumen de MoniTern para enumerar los nombres de servidor que ves. No ejecutes comandos ni uses SSH».** Copia el nombre exacto de esa lista en tu consulta.

MoniTern suele usar el nombre visible. Lo sustituye por uno como `Servidor 1` si coincide con un destino configurado (incluido un alias SSH, sin distinguir mayúsculas), contiene una secuencia con formato IPv4 o incluye `:` o `/`. Esto también se aplica a los informes. La tarjeta conserva su nombre original.

Por ejemplo, `Atlas` sigue siendo `Atlas` si su alias es `atlas-prod`. Si el primer servidor activo se llama `Producción/API`, Carly ve `Servidor 1`. Si ese nombre ya existe, MoniTern añade `*` hasta que sea único. La numeración sigue el orden de los equipos habilitados. Vuelve a comprobarla si los reordenas. Si hay dudas, [cambia el nombre de la tarjeta](../fleet/) sin modificar el alias SSH.

## Estado e histórico

- `summary` y `alerts` muestran el estado y las alertas actuales.
- `history` y `archive` consultan lecturas recientes y el histórico guardado, respectivamente.
- `range` y `coverage` resumen un intervalo e indican cuánto tiempo se observó.
- `trends` compara periodos y `forecast` estima la evolución del disco.

## Investigación

- `incidents` busca incidencias e `incident` abre una por identificador.
- `processes` consulta instancias, `leaders` agrupa programas y `captures` enumera ventanas de captura. El acceso al histórico de procesos está desactivado por defecto.
- `maintenance` consulta ventanas de mantenimiento.

## Informes

`report` lee el informe local de 24 horas o 7 días con la selección guardada. La herramienta no ejecuta SSH, no programa tareas ni llama a un modelo. El chat de Carly sí puede enviar datos al proveedor configurado.

## Contrastar una respuesta con el panel

- `history` devuelve hasta 30 observaciones, no 30 minutos.
- `range` y `coverage` reciben segundos Unix en UTC. Se excluye el inicio y se incluye el final. Pide a Carly que indique la zona horaria.
- `trends` admite 1 h, 6 h, 24 h, 7 días (por defecto) y 30 días. `forecast` usa su propio [histórico de capacidad](../forecast/).
- `leaders` y `processes` devuelven hasta 25 resultados seleccionados. La CPU se expresa por núcleo. Los alias solo valen para esa consulta. Si falta una tasa de disco, no equivale a cero.
- `maintenance` consulta ventanas, no las programa. Para entregas periódicas usa [Informes](../reports/).

[Explorar los prompts](../prompts/)
