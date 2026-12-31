---
title: "Configuración avanzada"
description: "Ajusta el intervalo de muestreo y la distribución o edita servers.json de forma segura."
---

Para recoger menos lecturas, cambia **Ajustes → Monitorización → Frecuencia de actualización**. Para ver más servidores en pantalla, usa **Apariencia**. Son ajustes distintos.

![Monitorización con intervalo de dos segundos y tres umbrales de color](../images/es-metrics.webp)

## Qué cambiar

| Campo | Inicial | Efecto |
|---|---|---|
| `interval` | 2 s | Entre 1 y 60 segundos entre lecturas por servidor. Un intervalo largo puede ocultar ráfagas. |
| `levels` | 60, 80, 90 | Tres porcentajes crecientes entre 1 y 100. Solo cambian los colores, no las [alertas](../alerts/). |
| `columns` | 3 | Máximo de 1 a 3 columnas según el ancho disponible. |
| `limit` | 9 | De 1 a 16 servidores por página. El inventario admite hasta 32. |
| `processLimit` | 10 | De 1 a 10 procesos por servidor. La [vista](../views/) puede mostrar menos. |

Para una cuadrícula de cuatro equipos, elige dos columnas y cuatro servidores por página. Mantén los dos segundos si te interesan las ráfagas breves. El [guardado por lotes](../storage/) se ajusta por separado.

## Editar servers.json

1. Guarda los cambios pendientes en Ajustes. Entra en **Ajustes → Acerca de → Abrir JSON** o busca **MoniTern: editar servidores** en la paleta. Haz una copia privada del archivo original.
2. Cambia un campo cada vez. Usa JSON sin comentarios ni comas finales. El archivo no debe superar 64 KiB.
3. Guarda, vuelve al monitor y pulsa **C**. Comprueba los nombres y el intervalo. **R** actualiza las lecturas sin recargar el archivo.

:::caution
Este ejemplo completo solo monitoriza el equipo local. No lo pegues sobre tu inventario. En un archivo existente, cambia únicamente los campos necesarios.
:::

~~~json
{
  "servers": [
    {
      "name": "Local",
      "localHost": true
    }
  ],
  "interval": 5,
  "columns": 2,
  "limit": 4,
  "processLimit": 5,
  "levels": [
    60,
    80,
    90
  ],
  "history": {
    "enabled": true,
    "flushSeconds": 15,
    "sharing": "off"
  }
}
~~~

Cada servidor necesita un nombre y un destino únicos. Usa `localHost: true` o un [alias SSH](../ssh/), nunca ambos. Si el archivo no carga, ábrelo desde la paleta, recupera la copia y pulsa **C**. [Resolver problemas de guardado](../help/).
