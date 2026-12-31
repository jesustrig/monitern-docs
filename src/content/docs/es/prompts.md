---
title: "Biblioteca de prompts"
description: "Copia una consulta para diagnosticar un servidor, investigar una incidencia o revisar una previsión."
---

Copia un bloque en [Carly](../carly/). Sustituye Atlas y Boreal por los [nombres que ve Carly](../tools/#nombres-de-servidor-en-carly). Cada consulta funciona por separado. Revisa la configuración del proveedor antes de compartir lecturas.

## ¿Qué VPS necesita atención?

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Comprueba si el monitor está activo, en pausa o mal configurado.
Enumera alertas actuales, CPU, RAM y disco raíz por servidor.
Separa bloqueados, datos antiguos y equipos sin lecturas.
Prioriza solo equipos con datos recientes y justifica cada prioridad.
Trata los datos ausentes como desconocidos.
~~~

## ¿Es la CPU o el disco?

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Revisa los últimos 15 minutos de Atlas.
Compara CPU, carga de un minuto (load1), steal, espera de E/S, presión de CPU y E/S, ocupación temporal del disco y latencia.
Expresa la carga en tareas. No dispones del número de CPU lógicas, así que no estimes la carga por hilo.
Separa picos de actividad sostenida.
Indica qué respalda cada explicación y qué datos faltan.
Indica horas exactas, zona horaria y cobertura.
~~~

## Reconstruir la última incidencia

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Busca la última incidencia resuelta de Atlas.
Si no existe, detente.
Indica ID, regla, gravedad, apertura y recuperación.
Compara CPU, RAM, carga y escritura durante la incidencia con los 15 minutos anteriores y posteriores.
Marca los periodos incompletos.
Separa hechos de hipótesis.
Indica horas exactas, zona horaria y cobertura.
~~~

## ¿Qué programas coincidieron con el pico?

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Para la última incidencia resuelta de Atlas, comprueba si hay capturas de procesos coincidentes.
Si no tienes acceso o no hay muestras coincidentes, detente.
Muestra los tres primeros programas por CPU y por RAM por separado, con número de muestras.
Distingue CPU por núcleo de capacidad total.
No equipares procesos con sesiones ni atribuyas causas.
Indica horas exactas, zona horaria y cobertura.
~~~

## Comparar días consecutivos

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Compara las últimas 24 horas completas de Atlas con las 24 anteriores.
Indica medias de CPU, RAM, ocupación del disco raíz, carga y escritura.
Expresa diferencias de porcentajes en puntos.
Omite la variación si la cobertura de esa métrica es inferior al 70 % en algún periodo.
Indica horas exactas, zona horaria y cobertura.
~~~

## Comparar dos servidores

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Compara Atlas y Boreal durante las mismas seis horas.
Muestra CPU media y máxima, carga de un minuto (load1) en tareas, RAM disponible y ocupación del disco raíz.
Aclara que falta el número de CPU lógicas. No ordenes los servidores solo por la carga absoluta.
Indica la cobertura por separado y señala huecos en horas de carga.
Explica si el hardware o la falta de datos impiden ordenarlos.
Indica horas exactas, zona horaria y cobertura.
~~~

## ¿Cuándo podría llenarse el disco?

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Consulta la previsión del disco raíz de Atlas.
Indica hora de la lectura, GiB disponibles, ritmo de consumo y cobertura de la previsión.
Separa días hasta el 90 % y días hasta agotar el espacio.
Si no hay proyección, explica el motivo indicado.
No extrapoles desde la velocidad de escritura.
Trata los datos ausentes como desconocidos.
~~~

## Revisar el informe guardado

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Consulta el informe local con la selección guardada de servidores y contenido.
Indica el periodo si está disponible.
Resume los tres hallazgos prioritarios y los datos ausentes.
No crees tareas ni cambies la programación.
Trata los datos ausentes como desconocidos.
~~~

## ¿Por qué no recibí un aviso?

~~~text wrap
Usa solo MoniTern. No uses la terminal ni SSH ni hagas cambios.
Comprueba si el monitor está activo, en pausa o mal configurado.
Enumera las alertas actuales y las incidencias registradas en Atlas en la última hora.
Enumera las ventanas de mantenimiento globales y del servidor que consten y coincidan con esa hora.
Señala posibles silencios. MoniTern no puede confirmar la entrega de notificaciones.
Si no hay datos de ventanas vencidas, indícalo.
No crees ni canceles ventanas.
Trata los datos ausentes como desconocidos.
~~~

Para recibir resúmenes periódicos, [configura la entrega](../automation/). Para contrastar la respuesta revisa la [cobertura](../coverage/), la [selección de procesos](../process-history/) o la [previsión de disco](../forecast/).
