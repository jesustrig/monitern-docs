---
title: "Notificaciones de escritorio"
description: "Prueba la entrega en el escritorio y comprueba qué abre cada aviso interactivo."
---

Para comprobar la entrega basta con un aviso de prueba. No necesitas bajar un umbral ni desconectar un VPS.

1. Abre **Ajustes → Alertas**. En **Aplicar reglas a**, elige un servidor activo. Con el ámbito global se usa el primero de la lista activa.
2. Pulsa **Probar** y cambia a otra aplicación **antes de cinco segundos**. Deja Tern en ejecución.
3. Haz clic en la notificación de escritorio. En este ejemplo de KDE Plasma, la prueba abre Atlas en vivo. No crea una incidencia.

![Aviso de prueba de KDE para Atlas, identificado como prueba sin incidencia real](../images/es-test.webp)

## ¿Qué abre cada aviso?

| Aviso interactivo | Destino |
|---|---|
| Prueba | Detalle en vivo del servidor |
| Apertura, escalada o recuperación | La [incidencia](../incidents/) correspondiente |
| Simulación | La [gráfica de laboratorio](../simulations/), si aún se conserva |

Si hay cambios sin guardar en Ajustes, busca la opción para ir al destino sin perder el borrador. Si se está guardando, espera a que termine.

## ¿No aparece en el escritorio?

- Mira en Tern. Con la ventana en primer plano puede aparecer un mensaje interno. Repite con otra aplicación activa.
- Comprueba los permisos de notificación de Tern y el modo No molestar del escritorio. Un aviso alternativo enviado con `notify-send` no incluye enlace al panel.
- Si la prueba funciona pero no recibes avisos reales, revisa el [mantenimiento](../maintenance/) y las [incidencias](../incidents/). La prueba omite los silencios y no verifica la regla.
