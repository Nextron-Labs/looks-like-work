---
translated_from: 2026-12-11
title: La llamada de ventas que primero pide una actualización
summary: Un posible comprador envía un nuevo enlace de reunión minutos antes de la llamada. La página dice que tienes que actualizar la aplicación de Zoom antes de poder unirte.

situation: |
  Son las 10:58. Un posible cliente te espera en Zoom. Llevas semanas trabajando para conseguir una llamada con este comprador. Dos minutos antes del inicio te envía un enlace nuevo, porque el suyo «no funciona». La página dice que tu aplicación de Zoom está desactualizada y te ofrece una actualización, con un temporizador que marca el tiempo que falta para la reunión.

convincing:
  - Surge de una conversación real con un comprador al que quieres impresionar, en el momento en que menos probable es que te detengas.
  - La ventana de actualización puede formar parte de la página web, con una ventana de navegador de imitación incluida.
  - En un caso que describieron las autoridades suizas, el archivo descargado llevaba una firma digital válida.
  - Algunas variantes dicen que tu audio no funciona y ofrecen una «solución», a veces durante una llamada con un vídeo pregrabado de alguien que conoces.

request: Descargar y ejecutar una «actualización» desde la página de la reunión antes de unirte.

impact: |
  La descarga instala software de acceso remoto o malware en lugar de una actualización. Los atacantes pueden entonces ver tu pantalla, llevarse contraseñas guardadas y datos de clientes, y usar tu portátil para llegar a la red de la empresa. En un caso que investigó Arctic Wolf, toda la secuencia duró menos de cinco minutos y el atacante mantuvo el acceso durante 66 días.

do_now: Cierra la página, abre Zoom por tu cuenta y pide al cliente el ID de la reunión.
carry_on: Si necesitas una actualización, usa el portal de software de tu empresa o habla con el equipo de TI. El cliente puede esperar dos minutos.
if_you_acted: Dile enseguida al equipo de TI que ejecutaste una actualización desde una página de reunión, con la hora y el portátil que usaste. Deja el portátil encendido y sigue sus instrucciones.

tour:
  when: Martes, 10:58
  who: Ventas
  question: El comprador está esperando. ¿Qué haces?
  choices:
    - text: Hago clic en Actualizar ahora. Es un momento, y es para Zoom.
      why: La actualización viene de la página, no de Zoom. Las actualizaciones llegan a través de la propia aplicación o del portal de software de tu empresa, nunca desde un enlace de reunión.
    - text: Me uno desde el teléfono e instalo allí la actualización.
      why: Es mejor que en tu portátil, pero sigue siendo un instalador desconocido, y en tu teléfono están tu correo y tu aplicación de autenticación. Únete desde una aplicación que ya tengas.
    - text: Cierro la página, abro Zoom por mi cuenta y pido el ID de la reunión.
      why: Sigues teniendo la llamada, dos minutos más tarde. A un comprador real no le importará, y un atacante no tiene nada con lo que trabajar.

handout_card:
  title: Un enlace de reunión pide actualizar
  who: Ventas, dirección y quien se reúna con externos
  cue: una página de reunión dice que tu app no está al día
  request: Actualiza para unirte a la llamada.
  response: Ciérrala. Únete desde la app instalada con el ID de la reunión.

illustration:
  caption: Basado en casos publicados por la Oficina Federal de Ciberseguridad de Suiza (junio de 2026) y Arctic Wolf (abril de 2026), trasladados a un contexto de ventas. Los nombres y las direcciones son inventados.
  panels:
    - alt: Un correo de «Jordan Reyes, Responsable de Compras, Northwind Logistics» que dice que su enlace de Zoom no funciona, con un enlace nuevo para la llamada de las 11:00.
      legend:
        - Un enlace de sustitución, enviado minutos antes de la llamada.
    - alt: Una página del navegador que muestra «Iniciando reunión» y una ventana titulada «Actualización necesaria» que dice «Tu versión de Zoom está obsoleta», con un temporizador y un botón Actualizar ahora.
      legend:
        - La ventana de actualización forma parte de la página web. Zoom no interviene.
        - Un temporizador para que no te pares a pensar.

clip:
  steps:
    - caption: 10:58. Tras semanas de esfuerzo, el comprador envía otro enlace a la llamada de las 11:00.
      visual: Un correo con un nuevo enlace de reunión.
    - caption: El nuevo enlace abre una página que nunca habías visto.
      visual: El enlace está marcado en rojo.
    - caption: La página dice que tu Zoom no está actualizado.
      visual: Una página de reunión con una ventana «Actualización necesaria».
    - caption: La ventana de actualización y el temporizador son de la página. Zoom no interviene.
      visual: La ventana de actualización y el temporizador están marcados.
    - caption: La descarga es software de acceso remoto o malware, a veces con una firma válida.
      visual: La ventana de actualización sigue marcada.

sources:
  - publisher: Swiss Federal Office for Cybersecurity (BACS)
    title: "Week 26: When updates become traps – Malware spreads through fake Zoom invitations"
    note: Dos casos. Una persona que anunciaba un inmueble recibió el contacto de un supuesto interesado que le envió un enlace de sustitución; por otro lado, una invitación llegó a un buzón de trabajo. Ambos llevaban a una actualización falsa, una de ellas con firma válida.
  - publisher: Arctic Wolf
    title: BlueNoroff Uses ClickFix, Fileless PowerShell, and AI-Generated Fake Zoom Meetings to Target Web3 Sector
    note: La invitación de calendario de un contacto profesional, un enlace de Zoom de imitación, un audio que falla y un aviso «Actualizar ahora» segundos después de unirse.
  - publisher: Departamento de Justicia de EE. UU.
    title: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency
    note: El esquema «FaceStealer». Invitaciones desde cuentas secuestradas de personas que el objetivo conoce, un vídeo pregrabado y una «solución» para problemas de audio.
---

## Cómo construimos este escenario

La Oficina Federal de Ciberseguridad de Suiza (BACS, antes NCSC) describió dos casos en su resumen semanal del 30 de junio de 2026. En el primero, una persona que anunciaba un inmueble recibió el contacto de un supuesto interesado que le propuso una llamada por Zoom y, cuando el enlace original «no funcionó», le envió otro. El enlace abría una copia del sitio de Zoom en la que una ventana emergente «pedía una actualización urgente». La ventana emergente era una ventana de navegador falsa integrada en la página, con una barra de direcciones de imitación. En el segundo caso, una invitación a una reunión llegó a un buzón de trabajo, y el archivo de «actualización» llevaba una firma digital válida. BACS aconseja unirse a las reuniones desde la aplicación que ya tienes y obtener las actualizaciones solo a través de la aplicación instalada o del sitio web oficial.

Trasladamos el primer caso a un contexto de ventas porque la decisión del empleado es la misma: un contacto al que quieres agradar, un enlace de última hora y la exigencia de instalar algo.

## Casos relacionados

- **Arctic Wolf (abril de 2026):** una empresa norteamericana recibió una invitación de calendario de alguien que se hacía pasar por el responsable del área legal de una consultora. El enlace de la reunión se cambió por un dominio que imitaba al de Zoom. El audio «falló» y, ocho segundos después de unirse, una capa superpuesta con el aviso «Zoom SDK obsoleto» ofrecía *Actualizar ahora*. La secuencia se completó en menos de cinco minutos y el atacante mantuvo el acceso durante 66 días. El análisis de Arctic Wolf sobre el alojamiento del atacante encontró más de 80 dominios que imitaban a Zoom y Teams, registrados entre finales de 2025 y marzo de 2026.
- **Departamento de Justicia de EE. UU. y FBI (noviembre de 2026):** en el esquema «FaceStealer», las invitaciones llegaban desde cuentas secuestradas de personas que el objetivo conocía, durante la llamada se reproducía un vídeo pregrabado y al objetivo se le decía que no se le oía y se le ofrecía una «solución» que instalaba malware. El FBI cifró el robo en más de 400 millones de dólares estadounidenses en 18 meses, sobre todo a objetivos del sector de las criptomonedas y Web3.

## Por qué funciona este consejo

Unirte desde la aplicación que ya tienes saca por completo de la ecuación la página del atacante. Las actualizaciones llegan desde la aplicación o desde el portal de software de tu empresa, así que una página de reunión nunca necesita ofrecerte una. Los dos minutos de espera son reales, pero pocos, y un comprador real esperará.
