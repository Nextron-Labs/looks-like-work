---
translated_from: 2026-12-11
title: La llamada del soporte técnico después de la avalancha de spam
summary: Tu bandeja de entrada se llena de repente de correos de registro. Luego «TI» te llama por Teams y se ofrece a arreglarlo si le dejas tomar el control de tu equipo.

situation: |
  Es jueves, 09:05. En veinte minutos han llegado a tu bandeja de entrada cientos de confirmaciones de suscripción a boletines. Entonces entra una llamada de Teams de «Soporte TI». Han visto el problema y pueden arreglarlo ahora si abres Asistencia rápida, introduces el código que te dan y les permites ver tu pantalla.

convincing:
  - El spam es real, así que una llamada sobre él parece un buen servicio, y no una llamada no solicitada.
  - Quien llama sabe lo que está pasando porque lo ha provocado. La avalancha es la preparación.
  - Las llamadas de Teams desde fuera de la empresa pueden usar nombres como «Soporte técnico» o «Soporte de TI»; la etiqueta «Externo» es pequeña y fácil de pasar por alto.
  - Asistencia rápida es una herramienta auténtica de Microsoft que ya está instalada en la mayoría de los portátiles con Windows.

request: Iniciar Asistencia rápida (u otra herramienta de acceso remoto), introducir el código que te da quien llama y permitirle ver y controlar tu pantalla.

impact: |
  Quien llama obtiene tu pantalla y tu teclado. Microsoft ha visto que esto lleva a la instalación de herramientas de acceso remoto, a la captura de contraseñas y, en 2024, al ransomware Black Basta en toda la empresa. En un caso que Microsoft describió en marzo de 2026, dos empleados rechazaron las llamadas y un tercero aceptó. Bastó con que uno aceptara.

do_now: Rechaza el acceso remoto. Ponte en contacto con el soporte técnico a través del directorio de la empresa y cuéntales lo del spam y lo de la llamada.
carry_on: El soporte técnico real puede encargarse de la avalancha de spam, normalmente sin tocar tu equipo. Si alguna vez necesitan acceso remoto, te explicarán cómo se identifican.
if_you_acted: Termina la sesión y llama ahora al soporte técnico con el número del directorio. Cuéntales qué vio o hizo quien llamaba, y si escribiste alguna contraseña durante la conexión. Deja el equipo encendido salvo que TI te indique lo contrario.

tour:
  when: Jueves, 09:05
  who: Todo el mundo
  question: Quien llama te ha leído un código. ¿Qué haces?
  choices:
    - text: Introduzco el código. El spam es real y se ofrecen a arreglarlo.
      why: La avalancha era la preparación y la llamada es el ataque. Con el código y «Permitir», tienen tu pantalla, y el control está a un clic más.
    - text: Les pido que demuestren que son de TI, por ejemplo, diciéndome mi número de empleado.
      why: Los atacantes suelen tener ese tipo de datos. No negocies en una llamada que no iniciaste tú. Cuelga y ponte tú en contacto con el soporte técnico.
    - text: Rechazo y aviso de las dos cosas al soporte técnico, a través del directorio de la empresa.
      why: Recibes ayuda real con el spam, y TI se entera de un ataque que probablemente también va dirigido a tus compañeros.

handout_card:
  title: TI te llama por tu spam
  who: Todo el mundo
  cue: de repente, mucho spam y luego una llamada o chat de Teams de «TI»
  request: Abre Asistencia rápida e introduce este código.
  response: Rechaza. Busca tú al soporte técnico en el directorio de la empresa.

illustration:
  caption: Basado en los informes de Microsoft sobre el abuso de Asistencia rápida (mayo de 2024) y sobre llamadas falsas de soporte de TI por Teams (marzo y septiembre de 2026). Los nombres y los códigos son inventados.
  panels:
    - alt: Una bandeja de entrada con 347 mensajes sin leer, todos confirmaciones de suscripción a boletines de distintos remitentes en pocos minutos.
      legend:
        - Cientos de correos de registro en minutos. La avalancha es la preparación.
    - alt: Una llamada de Teams de «Soporte TI» marcada como Externo, con un mensaje de chat que te pide abrir Asistencia rápida e introducir el código que te van a dar.
      legend:
        - La llamada viene de fuera de tu empresa.
        - La petición es abrir Asistencia rápida e introducir su código.
    - alt: Asistencia rápida pide un código de seguridad del asistente y luego pregunta si quieres mostrar tu pantalla al asistente.
      legend:
        - El código conecta a quien llama con tu equipo.
        - Elegir «Permitir» comparte tu pantalla, y el control está a un clic más.

clip:
  steps:
    - caption: De golpe, tu bandeja recibe cientos de correos de registro.
      visual: Una bandeja de entrada con 347 confirmaciones de boletines sin leer.
    - caption: La avalancha es deliberada. Prepara el terreno para lo que viene.
      visual: Toda la bandeja de entrada está marcada.
    - caption: Llamada de Teams de «Soporte TI». Mira la etiqueta Externo.
      visual: Una llamada entrante de Teams marcada como Externo.
    - caption: Se ofrecen a arreglarlo si abres Asistencia rápida e introduces su código.
      visual: El mensaje de chat que pide usar Asistencia rápida está marcado.
    - caption: El código y «Permitir» entregan tu pantalla. El control está a un clic.
      visual: Asistencia rápida con el campo del código y el botón Permitir marcados.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Threat actors misusing Quick Assist in social engineering attacks leading to ransomware
    note: Bombardeo de correo y después una llamada o un mensaje de Teams de un falso equipo de TI; Asistencia rápida; ransomware Black Basta.
  - publisher: Microsoft Security Blog
    title: "Help on the line: How a Microsoft Teams support call led to compromise"
    note: Dos empleados se negaron; un tercero concedió acceso con Asistencia rápida e introdujo sus credenciales en un formulario falsificado.
  - publisher: Microsoft Security Blog
    title: "Impersonating IT support: how threat actors turn a remote session into enterprise-wide access"
  - publisher: Microsoft Threat Intelligence y Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Intentos de llamadas maliciosas por Teams, de julio a septiembre de 2026.
  - publisher: Microsoft Learn
    title: Use Quick Assist to help users
    note: La fecha indicada es la de la última actualización. Describe el código de seguridad y los avisos de «Permitir».
---

## Lo que dicen los informes

Microsoft informó en mayo de 2024 de que un grupo al que denomina Storm-1811 primero inundaba las bandejas de entrada de sus víctimas suscribiendo sus direcciones a gran cantidad de boletines y servicios. Después llamaba alguien que se hacía pasar por soporte de TI y se ofrecía a solucionar el problema. Desde finales de mayo de 2024, el contacto también llegaba por Microsoft Teams, desde organizaciones creadas por los atacantes con nombres visibles como «Help Desk», «Help Desk IT», «Help Desk Support» e «IT Support». La víctima pulsaba Ctrl + Windows + Q para iniciar Asistencia rápida, introducía el código de seguridad de quien llamaba, permitía compartir la pantalla y después aprobaba la solicitud de control de quien llamaba. Lo que siguió incluyó herramientas de acceso remoto y, en varios casos, el ransomware Black Basta.

Las publicaciones de Microsoft de 2026 muestran que el patrón continúa. En un caso que empezó en noviembre de 2025, las llamadas falsas de TI por Teams fallaron dos veces antes de que un tercer empleado concediera acceso y escribiera sus credenciales en un formulario falsificado. Una publicación de septiembre de 2026 describe chats y llamadas externos por Teams con pretextos como «Actualización del filtro de spam», en los que las personas pasaron por alto las etiquetas de organización externa y el aviso de aceptar o bloquear antes de abrir Asistencia rápida.

## ¿Con qué frecuencia ocurre?

- El informe de Microsoft sobre amenazas por correo electrónico del tercer trimestre de 2026 contabilizó unos **141 000 intentos de llamadas maliciosas por Teams** entre julio y septiembre de 2026, detectados en la telemetría de Microsoft.
- La edición del segundo trimestre de 2026 (publicada el 23 de julio de 2026) indicó que los intentos semanales de phishing por voz en Teams habían alcanzado casi diez veces su nivel de mediados de 2025.

## Para los equipos de TI

Microsoft recomienda limitar qué organizaciones externas pueden contactar con el personal por Teams, bloquear los inquilinos de prueba, eliminar Asistencia rápida donde no sea necesaria (o sustituirla por una herramienta gestionada como Ayuda remota) y dar al soporte técnico una forma de identificarse que el personal pueda comprobar. Microsoft también afirma que nunca se pone en contacto sin que se lo pidan para solicitar acceso a tu dispositivo.
