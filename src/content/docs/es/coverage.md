---
title: "Cobertura y resolución"
description: "Distingue los intervalos de la gráfica, los segundos observados y las lecturas disponibles."
---

Un hueco significa que MoniTern no tiene observaciones de ese tramo. No permite saber si el VPS estuvo caído. Consulta el [estado de conexión](../connection/) y las incidencias por separado.

![Boreal con un hueco en el histórico simulado de 24 horas](../images/es-history2.webp)

## Por qué 60/60 puede ser incompleto

Imagina una hora dividida en 60 intervalos de un minuto. Si registras 30 segundos de cada minuto, los 60 intervalos tienen datos, pero solo has observado media hora.

- **Intervalos**. Cada intervalo con datos cuenta una vez. La gráfica de un minuto admite hasta 30 intervalos. Las demás, hasta 60.
- **Cobertura temporal**. La comparación estima el tiempo a partir de las muestras y el intervalo de muestreo configurado. No es el porcentaje de disponibilidad del servicio.
- **Cobertura por métrica**. Puede registrarse un error de conexión sin lectura de CPU. Si falta una métrica, no entra en la media como cero.

## ¿Qué detalle se conserva?

MoniTern agrupa las muestras antiguas en bloques de SQLite más amplios. La tabla indica la duración del bloque tras el mantenimiento, no la frecuencia de muestreo ni la distancia entre puntos de la gráfica.

| Antigüedad | Resolución almacenada |
|---|---|
| Menos de 1 h | Lecturas individuales con precisión de un segundo |
| 1 h – 24 h | 30 s |
| 1 – 7 días | 5 min |
| 7 – 30 días | 30 min |
| Desde los 30 días | 1 h |

La retención inicial es de 365 días. MoniTern excluye los bloques que cruzan los límites solicitados en lugar de inventar lecturas parciales. Si la resolución es insuficiente, amplía el periodo. Los bloques antiguos conservan agregados, no el segundo exacto de un pico.

## Faltan datos recientes

Comprueba que el histórico esté activo globalmente y para ese servidor. Mantén abiertos el bloque y una ventana de Tern y verifica que el monitor no esté en pausa. Las muestras se guardan por lotes, normalmente cada 15 segundos. En **Ajustes → Almacenamiento**, revisa la cola y guarda el lote pendiente. Esto no reconstruye huecos anteriores.
