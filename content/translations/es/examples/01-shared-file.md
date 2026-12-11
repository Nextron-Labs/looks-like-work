---
translated_from: 2026-12-11
title: El archivo compartido que te pide iniciar sesión
summary: Un contacto de una empresa colaboradora que conoces comparte un documento. La notificación es auténtica, pero al abrirlo llegas a una segunda página de inicio de sesión.

situation: |
  Es lunes, 08:52. Dana, tu contacto en una consultora colaboradora con la que trabajas desde hace años, ha compartido un archivo llamado «Bonificaciones del T4 2026». La notificación llega desde la dirección real de Dana. Haces clic en **Abrir**, ves una vista previa y, a continuación, una página te pide que vuelvas a iniciar sesión para ver el documento.

convincing:
  - La notificación es auténtica. La envía la cuenta real de una empresa colaboradora, pero esa cuenta la controlan los atacantes, así que el nombre, la firma y el historial cuadran.
  - El nombre del archivo encaja con la época del año. Microsoft ha visto nombres como «Informe de auditoría 2024» y «Formularios relacionados con la declaración de impuestos».
  - La página de inicio de sesión se parece a la que usas todos los días, y puede pasarle tu aprobación de MFA directamente al atacante.

request: Introducir tu contraseña del trabajo, y aprobar el inicio de sesión, en una página a la que llegaste desde un archivo compartido.

impact: |
  La página se coloca entre tú y el servicio real. Reenvía tu contraseña y tu aprobación de MFA y se queda con la sesión iniciada para el atacante. Así, los atacantes pueden leer tu correo, crear reglas que ocultan las respuestas y enviar el mismo «archivo compartido» a todas las personas con las que trabajas. En una campaña que Microsoft describió en enero de 2026, los atacantes enviaron más de 600 correos de phishing de seguimiento desde un único buzón comprometido y respondieron a quienes preguntaban si era auténtico.

do_now: No inicies sesión. Pregúntale a Dana en una conversación aparte si lo compartió.
carry_on: Si el archivo es real, pídele a Dana que lo comparta con tu cuenta de la empresa y ábrelo desde tu propio OneDrive, SharePoint o Teams. Avisa de la notificación en cualquier caso.
if_you_acted: Dile al equipo de TI que introdujiste tu contraseña en una página a la que llegaste desde un archivo compartido, y cuándo. Tienen que cerrar todas tus sesiones y buscar reglas de correo nuevas, porque cambiar solo la contraseña no pone fin a una sesión robada.

tour:
  when: Lunes, 08:52
  who: Todo el mundo
  question: El documento te espera. ¿Qué haces?
  choices:
    - text: Inicio sesión. Viene de la dirección real de Dana, así que debe de estar bien.
      why: La cuenta de Dana es real, pero puede que no sea Dana quien la está usando. Los atacantes se apoderan del buzón de una empresa colaboradora porque sus mensajes inspiran confianza, y la página de inicio de sesión les pasa tu contraseña y tu aprobación directamente.
    - text: Compruebo que el candado y la dirección parecen correctos, y luego inicio sesión.
      why: Vale la pena mirarlo, pero no resuelve la duda. Estas páginas usan certificados válidos y direcciones creíbles. La verdadera pregunta es si Dana compartió el archivo, y solo Dana puede responderla.
    - text: Cierro la página y le pregunto a Dana, en un mensaje nuevo o por teléfono, si lo envió.
      why: Una conversación aparte es el único canal que el atacante no controla. Si el archivo es real, Dana puede compartirlo como es debido en un minuto.

handout_card:
  title: Un archivo compartido pide iniciar sesión
  who: Todo el mundo
  cue: un conocido comparte un archivo y luego aparece un inicio de sesión
  request: Inicia sesión para ver el documento.
  response: No inicies sesión. Pregunta al remitente por otro chat o llamada.

illustration:
  caption: Basado en las campañas de archivos compartidos que Microsoft describió en octubre de 2024 y enero de 2026. Los nombres, las direcciones y el archivo son inventados.
  panels:
    - alt: Una ventana de correo con el aviso «Dana Weber compartió un archivo contigo», un PDF llamado «Bonificaciones del T4 2026» y un botón Abrir.
      legend:
        - La cuenta de un contacto real. La notificación es auténtica, pero el atacante está usando la cuenta.
        - Abrir lleva a una vista previa y, de ahí, a otra página.
    - alt: Una página del navegador en alderfinch-docs.example con el título «Documento seguro. Inicia sesión para ver», que pide el correo electrónico y la contraseña.
      legend:
        - Un segundo inicio de sesión, después de haber abierto ya el archivo compartido.
        - No es la dirección de inicio de sesión habitual de tu empresa.

clip:
  steps:
    - caption: Lunes temprano. Un socio te comparte un archivo.
      visual: Una notificación de correo que dice que Dana Weber ha compartido «Bonificaciones del T4 2026».
    - caption: La notificación es auténtica. Viene de la cuenta real de Dana, que ahora controlan los atacantes.
      visual: La línea del remitente está marcada en rojo.
    - caption: Al abrirlo, una página te pide *iniciar sesión de nuevo* para verlo.
      visual: Una página de inicio de sesión con el título «Documento seguro. Inicia sesión para ver».
    - caption: Lo que introduzcas aquí, contraseña y aprobación, va al atacante.
      visual: El formulario de inicio de sesión y la barra de direcciones están marcados.
    - caption: Solo Dana puede decir si lo compartió. Pregúntale por otro chat o llamada.
      visual: Las dos pantallas, una al lado de la otra.

sources:
  - publisher: Microsoft Threat Intelligence
    title: File hosting services misused for identity phishing
    note: Cuentas comprometidas de proveedores de confianza comparten archivos a través de OneDrive, SharePoint y Dropbox; el archivo lleva a una página de inicio de sesión de tipo adversario en el medio (AiTM).
  - publisher: Microsoft Defender Security Research Team
    title: Resurgence of a multi-stage AiTM phishing and BEC campaign abusing SharePoint
    note: Campaña contra el sector energético; más de 600 correos de seguimiento desde un solo buzón; hubo que revocar las sesiones, no solo restablecer las contraseñas.
  - publisher: Microsoft Threat Intelligence y Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Cifras de prevalencia de julio a septiembre de 2026.
---

## Lo que dicen los informes

Microsoft informó en octubre de 2024 de que, desde mediados de abril de 2024, los atacantes usaban cada vez más **cuentas comprometidas de proveedores de confianza** para compartir archivos a través de OneDrive, SharePoint y Dropbox. Como el archivo se comparte desde una cuenta real, el correo de notificación es el del propio servicio. En SharePoint y OneDrive muestra la dirección del usuario del proveedor. Algunos destinatarios tenían que introducir primero su dirección de correo y un código de un solo uso para que se abriera una vista previa de solo lectura, con un enlace que llevaba a una página de adversario en el medio (AiTM). Microsoft describió las campañas como «genéricas y oportunistas».

En enero de 2026, Microsoft describió una campaña similar contra organizaciones del sector energético, con un archivo compartido en SharePoint sobre una propuesta o un acuerdo de confidencialidad (NDA). Tras robar una sesión, los atacantes crearon una regla de bandeja de entrada que eliminaba el correo entrante, enviaron más de 600 correos de phishing de seguimiento a los contactos de la víctima y respondieron a los destinatarios que cuestionaban el mensaje. Microsoft subrayó que restablecer la contraseña no bastaba: había que revocar las sesiones y eliminar los cambios de MFA que había hecho el atacante.

## ¿Con qué frecuencia ocurre?

El informe de Microsoft sobre amenazas por correo electrónico del tercer trimestre de 2026 (publicado el 5 de noviembre de 2026) contabilizó unos **7300 millones de amenazas de phishing por correo electrónico** detectadas entre julio y septiembre de 2026. De los ataques que incluían una carga útil, aproximadamente **entre el 94 % y el 96 % llevaban a un sitio de phishing o a una página de inicio de sesión falsa**, y no a malware. Son detecciones en la telemetría de Microsoft; el informe advierte de que las cifras no indican si los mensajes se abrieron ni si se comprometieron cuentas. DocuSign fue el servicio empresarial más suplantado en septiembre de 2026, con el 29 % de los mensajes con remitente falsificado de ese mes, lo que recuerda que las solicitudes de firma electrónica funcionan igual que los archivos compartidos.

## Variantes que requieren la misma decisión

- Una solicitud de firma electrónica, un mensaje de voz, un portal de «mensajes seguros» o un documento de Recursos Humanos en lugar de un archivo compartido.
- Un código QR dentro de un PDF que lleva al mismo tipo de página de inicio de sesión. Microsoft observó que los PDF transportaban el 78 % de los ataques con código QR en julio y agosto de 2026, y el 61 % en septiembre.
- Un archivo compartido por un compañero de tu propia empresa cuya cuenta controlan los atacantes.

## Por qué funciona este consejo

Comprobar la dirección y el candado a veces ayuda, pero los atacantes usan certificados válidos y, en algunas campañas, servicios de alojamiento auténticos. Confirmarlo con el remitente por un canal que eliges tú responde a la pregunta que importa: ¿lo compartió? Si lo hizo, puede compartirlo con tu cuenta de la empresa, donde nunca necesitas un segundo inicio de sesión.
