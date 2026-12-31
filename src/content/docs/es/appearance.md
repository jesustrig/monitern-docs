---
title: "Distribución y colores"
description: "Configura la cuadrícula, las métricas ocultas, el muestreo y los colores."
---

## Ver más servidores en un bloque

Entra en **A → Apariencia**. Para cuatro equipos, prueba dos columnas y cuatro servidores por página. Si añades un quinto, sube el tamaño de página a seis o conserva cuatro y usa **[** y **]** para cambiar de página. Las columnas son un máximo. Un bloque estrecho puede mostrar menos.

| Ajuste | Inicial | Rango |
|---|---:|---:|
| Columnas | 3 | 1–3 |
| Servidores por página | 9 | 1–16 |
| Filas de procesos por servidor | 10 | 1–10 |

El límite de procesos es un máximo. La vista y la altura disponible pueden reducirlo. Guarda la vista inicial en Apariencia. Usa el selector de la cuadrícula para probar otra distribución.

## Conservar los núcleos de CPU más tiempo

Usa **Ocultar métricas** para quitar secciones. Si solo quieres cambiar qué desaparece primero al perder altura en Automática, edita `hideFirst` en [servers.json](../advanced/#editar-serversjson).

Integra estas propiedades en tu configuración actual. No sustituyas el archivo.

~~~json
{
  "hide": ["swap"],
  "hideFirst": ["networkChart", "processes", "ramDetail", "swap", "io", "cores"]
}
~~~

El ejemplo oculta la swap y retira la gráfica de red antes que las barras por núcleo. La prioridad se aplica cuando Automática reduce la vista Normal. No fuerza los núcleos en Compacta o Mínima. Una lista específica de servidor sustituye a la lista global correspondiente. Pulsa **C** para recargar.

## Muestreo y colores

En **Ajustes → Monitorización** puedes elegir entre 1 y 60 segundos entre lecturas. El valor inicial es de 2 segundos. Un intervalo mayor puede perder ráfagas breves. Los niveles de color iniciales son 60 %, 80 % y 90 %. Mantenlos en orden ascendente.

:::tip
Un disco al 83 % puede cambiar de color sin abrir una incidencia. Configura las [reglas de alerta](../alerts/) por separado.
:::
