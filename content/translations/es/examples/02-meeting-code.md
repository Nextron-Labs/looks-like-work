---
translated_from: 2026-12-11
title: El código de reunión que inicia sesión en tu nombre
summary: Una invitación de Teams te da un código para introducirlo en una página auténtica de Microsoft. La página es real, y el código permite al remitente iniciar sesión como tú.

situation: |
  Es lunes, 09:40. Una experta reconocida con la que llevas un tiempo hablando por WhatsApp te envía una invitación de Teams para una llamada de preparación de un panel. Para unirte, dice, ve a microsoft.com/devicelogin e introduce el código de la reunión. La página es auténtica de Microsoft. Después de introducir el código, te pregunta si estás intentando iniciar sesión en una aplicación en otro dispositivo. Tú solo querías unirte a una reunión.

convincing:
  - La página es de Microsoft, en microsoft.com, así que supera cualquier comprobación de la dirección.
  - Nunca escribes una contraseña. Parece que te unes a una llamada, no que inicias sesión.
  - Puede que el remitente haya pasado días ganándose tu confianza, haciéndose pasar por alguien destacado en tu sector.
  - Los kits de phishing más recientes crean el código solo cuando haces clic, así que sigue siendo válido cuando lo usas.

request: Introducir un código que te han enviado en la página de inicio de sesión de dispositivos de Microsoft y confirmar el inicio de sesión.

impact: |
  El código vincula tu cuenta a un inicio de sesión que empezó el atacante. Este recibe tokens que siguen funcionando después de que cierres la página, sin tu contraseña y sin otra solicitud de MFA. Microsoft ha visto a atacantes usarlos para buscar en los buzones palabras como «contraseña» y «admin», copiar correos y enviar el mismo señuelo desde la cuenta de la víctima a sus compañeros.

do_now: Cancela. Abre Teams por tu cuenta. Introduce un código de dispositivo solo para una configuración que hayas empezado tú.
carry_on: Si la reunión es real, pide a quien la organiza un enlace normal de Teams o llámale a un número que ya tengas. Avisa de la invitación.
if_you_acted: Dile ahora al equipo de TI que introdujiste un código de dispositivo que venía en una invitación, y cuándo. Tienen que revocar tus sesiones; cambiar la contraseña no las cierra.

tour:
  when: Lunes, 09:40
  who: Todo el mundo
  question: La página auténtica de Microsoft te pide que confirmes. ¿Qué haces?
  choices:
    - text: Continúo. La dirección es microsoft.com, así que es segura.
      why: La página es auténtica, y ahí está el truco. Si continúas, la sesión del atacante se inicia con tu cuenta, sin necesidad de contraseña.
    - text: Continúo, pero cambio la contraseña justo después.
      why: El atacante recibe tokens, no tu contraseña. Cambiarla no lo detiene; el equipo de TI tiene que revocar las sesiones. Es mejor no continuar en absoluto.
    - text: Cancelo, y me uno desde la aplicación de Teams o pido un enlace normal a quien organiza.
      why: Unirse a una reunión nunca requiere un código de dispositivo. Cancelar no cuesta nada, y quien organiza la reunión de verdad puede enviarte un enlace normal.

illustration:
  caption: Basado en el phishing con código de dispositivo que Microsoft describió en febrero de 2025, abril de 2026 y septiembre de 2026. Los nombres y el código son inventados.
  panels:
    - alt: Una invitación por correo de «Prof. Elena Marsh» para una llamada de Teams, con el código de reunión KX7P-4QWD y la indicación de introducirlo en microsoft.com/devicelogin.
      legend:
        - El «código de reunión» es un código de inicio de sesión para un dispositivo.
        - Un contacto destacado que primero se ganó tu confianza por chat.
    - alt: La página de inicio de sesión de dispositivos en microsoft.com/devicelogin con el código introducido, que pregunta «¿Intenta iniciar sesión en una aplicación de otro dispositivo?», con los botones Cancelar y Continuar.
      legend:
        - La dirección auténtica de Microsoft, así que las comprobaciones de la dirección se superan.
        - La página trata de iniciar sesión en una aplicación o un dispositivo, no de unirse a una reunión.

clip:
  steps:
    - caption: Un contacto con quien chateas te envía una invitación de Teams con un código de reunión.
      visual: Un correo de invitación con el código KX7P-4QWD.
    - caption: El *código de reunión* es un código de inicio de sesión recién creado por el remitente.
      visual: El código está marcado en rojo.
    - caption: Es la página real de Microsoft. La dirección es auténtica.
      visual: La página microsoft.com/devicelogin con la barra de direcciones marcada.
    - caption: Pregunta si inicias sesión en una app en otro dispositivo. Solo querías unirte a una llamada.
      visual: La pregunta de confirmación está marcada.
    - caption: Si continúas, el remitente inicia sesión como tú, sin necesitar contraseña.
      visual: Las dos pantallas, una al lado de la otra.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Storm-2372 conducts device code phishing campaign
    note: Invitaciones falsas a reuniones de Teams con códigos de dispositivo, tras ganarse la confianza de la víctima por WhatsApp, Signal o Teams. Activa desde agosto de 2024.
  - publisher: Microsoft Defender Security Research Team
    title: Inside an AI-enabled device code phishing campaign
    note: Señuelos de facturas, solicitudes de propuestas (RFP), documentos compartidos y mensajes de voz; códigos generados al hacer clic, porque son válidos durante 15 minutos.
  - publisher: Microsoft Threat Intelligence
    title: "Unmasking EvilTokens: Getting to the root of device code phishing"
    note: Un kit de phishing como servicio que apareció en febrero de 2026.
---

## Lo que dicen los informes

Microsoft describió este patrón por primera vez en febrero de 2025. El actor al que denominaba Storm-2372 contactaba con personas por WhatsApp, Signal o Microsoft Teams, «haciéndose pasar falsamente por una persona destacada relevante para el objetivo», y después enviaba lo que parecía una invitación a una reunión de Teams. El ID de la reunión era un código de dispositivo que el atacante acababa de generar. Las víctimas lo escribían en la página auténtica de inicio de sesión de dispositivos de Microsoft, lo que entregaba al atacante tokens de acceso y de actualización. La actividad se venía produciendo desde agosto de 2024 contra organismos gubernamentales, ONG, servicios de TI, defensa, telecomunicaciones, salud, educación superior y energía en Europa, Norteamérica, África y Oriente Medio.

En abril de 2026, Microsoft describió una campaña más amplia que usaba el mismo flujo con señuelos empresariales cotidianos: facturas, solicitudes de propuestas, documentos compartidos, solicitudes de firma electrónica, mensajes de voz y caducidad de contraseñas. Una página falsa mostraba un botón «Verificar identidad» que creaba un código nuevo y abría la página real de Microsoft. Como un código de dispositivo solo es válido durante 15 minutos, generarlo al hacer clic hacía que siguiera siendo utilizable. La actividad posterior se centró en personal de finanzas, de dirección y administrativo.

## ¿Con qué frecuencia ocurre?

En septiembre de 2026, Microsoft atribuyó esta actividad a un kit de phishing como servicio llamado EvilTokens y afirmó que las campañas que «facilitó» comprometieron **más de 12 000 buzones en más de 10 000 organizaciones de todo el mundo**. Microsoft no indicó el periodo ni cómo se contó la cifra, así que tómala como un orden de magnitud y no como una tasa.

## Para los equipos de TI

Microsoft recomienda bloquear el flujo de código de dispositivo siempre que sea posible, usar los controles de flujos de autenticación del Acceso condicional y revocar los tokens de actualización de los usuarios afectados. Microsoft describe el flujo como de alto riesgo porque puede formar parte de un ataque de phishing. La mayoría de los empleados nunca lo necesitan; los pocos que sí (por ejemplo, para dispositivos de salas de reuniones o herramientas de línea de comandos) pueden quedar exentos.

## Por qué funciona este consejo

El consejo habitual, «comprueba la dirección», no sirve aquí porque la dirección es auténtica. La pregunta que hay que hacerse es la que repite esta guía: *¿este inicio de sesión lo empecé yo?* Unirse a una reunión nunca requiere un código de dispositivo.
