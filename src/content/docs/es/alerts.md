---
title: "Reglas de alerta"
description: "Elige qué abre una incidencia, cuándo aumenta su gravedad y cuándo se cierra."
---

Una barra de disco amarilla no implica que haya una incidencia. Los [colores del panel](../appearance/) ayudan a leer los valores. Las reglas de alerta determinan qué se registra y cuándo te avisa MoniTern.

## Configurar reglas

Abre **Ajustes → Alertas**. Define primero los valores globales. Para crear una excepción, selecciona solo ese servidor, cambia el campo que te interese y guarda. Los campos heredados siguen los cambios globales. Los personalizados mantienen su valor hasta que restaures la herencia.

![Ajustes de alertas con ámbito, notificación de prueba y simulaciones](../images/es-rules.webp)

## ¿Qué abre una incidencia por defecto?

| Regla | Condición | Espera |
|---|---|---|
| CPU, RAM | ≥ 90 % | 60 s |
| Swap | ≥ 80 % | 60 s |
| Disco, por volumen | ≥ 90 % | Inmediata |
| Libre en `/` | < 5 GiB | Inmediata, crítica |
| Carga de un minuto por hilo | ≥ 1× | 60 s |
| Sin conexión SSH | Fallo confirmado en otro intento | 30 s |

En las reglas porcentuales, el nivel crítico es del 95 % una vez alcanzado el umbral de aviso. La carga pasa a crítica al duplicar su límite. Pon a 0 la carga o los GiB libres para desactivar esa comprobación concreta. Un reinicio detectado es un evento independiente.

## ¿Por qué sigue activa la alerta al 88 % de CPU?

Imagina que la CPU se mantiene al 92 % durante 60 segundos. Se abre un aviso. Si después permanece al 97 % otros 60 segundos, aumenta la gravedad de la misma incidencia. Un salto breve al 97 % no basta.

Al 88 % ya está por debajo del umbral, pero sigue dentro del margen de recuperación. Con cinco puntos de margen, la CPU debe permanecer **al 85 % o menos durante 30 segundos**. Así se evitan avisos repetidos alrededor del 90 %. El mismo margen se aplica a RAM, swap y ocupación de disco.

La carga debe bajar del 90 % de su límite y el espacio libre debe alcanzar el 110 % de su mínimo. Con los valores iniciales, eso significa menos de 0,9× y al menos 5,5 GiB respectivamente.

## Probar sin cargar el VPS

Usa una [notificación de prueba](../notifications/) para verificar la entrega o [simula un ciclo de CPU](../simulations/) para investigar una incidencia. Para trabajos programados, usa [mantenimiento](../maintenance/) en lugar de subir los umbrales.
