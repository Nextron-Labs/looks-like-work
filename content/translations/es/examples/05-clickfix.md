---
translated_from: 2026-12-11
title: El cuadro «Verifica que eres humano» que te pide un comando
summary: Una verificación humana de aspecto familiar te pide pulsar Windows + R, pegar y pulsar Intro. Eso ejecuta un comando que la página ha copiado por ti.

situation: |
  Es miércoles, 12:30. Te estás inscribiendo en un congreso del sector que se celebra en enero. Antes de que cargue el formulario, aparece un cuadro «Verifica que eres humano». Marcas la casilla y te muestra tres pasos: pulsa Windows + R, pulsa Ctrl + V, pulsa Intro.

convincing:
  - Las verificaciones humanas están por todas partes, así que una más no llama la atención.
  - El sitio puede ser legítimo pero estar comprometido, o puedes haber llegado a él desde un anuncio, un resultado de búsqueda o un correo.
  - Los pasos son solo pulsaciones de teclas. No parece que estés instalando nada.
  - Después de pegar, el texto visible es una línea inofensiva como «No soy un robot». El comando en sí va delante, fuera de la vista.

request: Abrir el cuadro Ejecutar (o Terminal), pegar lo que la página copió en tu portapapeles y pulsar Intro.

impact: |
  Eres tú quien ejecuta el comando del atacante, y eso esquiva muchas protecciones. Microsoft lo ha visto instalar programas que roban contraseñas, como Lumma Stealer, y herramientas de acceso remoto. En un Mac, el mismo truco te pide pegar en Terminal, luego te pide la contraseña e instala un programa que roba información.

do_now: Cierra la página. Una verificación humana no tiene ningún motivo para pedirte que ejecutes un comando en tu equipo.
carry_on: Inscríbete desde el sitio del organizador en una pestaña nueva, o pídele otra forma de inscribirte. Si un sitio que necesitas sigue mostrando esto, avisa al equipo de TI para que lo revise y lo bloquee.
if_you_acted: Dile de inmediato al equipo de TI que ejecutaste un comando de una página web, y cuándo. No escribas contraseñas en ese equipo hasta que TI lo haya revisado.

tour:
  when: Miércoles, 12:30
  who: Todo el mundo
  question: Los pasos están en pantalla. ¿Qué haces?
  choices:
    - text: Sigo los tres pasos. Es solo una verificación.
      why: La página puso un comando en tu portapapeles. Windows + R abre el cuadro Ejecutar, Ctrl + V pega el comando e Intro lo ejecuta. Serías tú quien instala el software del atacante.
    - text: Hago los dos primeros pasos para ver qué se pega, y luego decido.
      why: Entonces el comando queda a una tecla de ejecutarse. Si tienes curiosidad, envía la dirección de la página al equipo de TI en lugar de montar tú el ataque.
    - text: Cierro la página. Las verificaciones humanas nunca piden ejecutar nada.
      why: Las verificaciones reales ocurren dentro de la página. Busca otra forma de inscribirte, y avisa al equipo de TI si un sitio que necesitas muestra esto.

handout_card:
  title: Una verificación humana pide teclas
  who: Todo el mundo
  cue: un cuadro «Verifica que eres humano» con pasos de teclado
  request: Pulsa Windows + R, luego Ctrl + V y luego Intro.
  response: Cierra la página. Una verificación humana nunca te pide ejecutar nada.

illustration:
  caption: Basado en la técnica ClickFix que Microsoft analizó en agosto de 2025. El sitio, el ID y el comando son inventados, y el comando está roto a propósito para que no pueda ejecutarse.
  panels:
    - alt: "Una página de inscripción a un congreso tapada por un cuadro titulado «Verifica que eres humano» con tres pasos: pulsa Windows + R, pulsa Ctrl + V, pulsa Intro."
      legend:
        - Tres pulsaciones de teclas que abren el cuadro Ejecutar, pegan un comando y lo ejecutan.
    - alt: El cuadro Ejecutar de Windows después de pegar, que solo muestra «No soy un robot, ID de verificación 4182». Una nota revela el comando oculto que va delante.
      legend:
        - Lo que ves después de pegar es una línea de aspecto inofensivo.
        - Lo que hay en realidad es un comando que descarga y ejecuta software (roto a propósito en este caso).

clip:
  steps:
    - caption: Aparece un cuadro «Verifica que eres humano» en un sitio que usabas.
      visual: Una página de inscripción con un cuadro de verificación humana.
    - caption: "Te da tres pasos: Windows + R, Ctrl + V, Intro."
      visual: Los tres pasos están marcados.
    - caption: Windows + R abre el cuadro Ejecutar. Ctrl + V pega lo que la página copió por ti.
      visual: El cuadro Ejecutar muestra «No soy un robot».
    - caption: Fuera de la vista hay un comando que descarga y ejecuta el software del atacante.
      visual: Una nota revela el comando oculto.
    - caption: Intro lo ejecutaría. Una verificación real nunca necesita tu teclado fuera de la página.
      visual: De vuelta al cuadro de verificación humana.

sources:
  - publisher: Microsoft Threat Intelligence y Microsoft Defender Experts
    title: "Think before you Click(Fix): Analyzing the ClickFix social engineering technique"
    note: Páginas falsas de CAPTCHA y de error, distribución por correo, anuncios y sitios comprometidos, y cargas útiles como Lumma Stealer.
  - publisher: Microsoft
    title: Microsoft Digital Defense Report 2025
    note: Sección «The rise of ClickFix».
  - publisher: Microsoft Threat Intelligence
    title: "From open lures to cloaked gates: How a macOS ClickFix campaign learned to hide"
    note: La versión para macOS, que consiste en pegar un comando en Terminal.
  - publisher: Microsoft Threat Intelligence
    title: New ClickFix variant "CrashFix" deploying Python Remote Access Trojan
  - publisher: mr.d0x (investigador de seguridad)
    title: FileFix – A ClickFix Alternative
    note: La variante de la barra de direcciones del Explorador de archivos.
---

## Lo que dicen los informes

El análisis de Microsoft de agosto de 2025 describe cuadros falsos de CAPTCHA, reCAPTCHA y Cloudflare Turnstile, textos de «ID de verificación», páginas de error con un botón «Cómo solucionarlo» y páginas falsas de verificación de Discord. Al hacer clic, se copia un comando en el portapapeles en segundo plano. Después se le dice al visitante que lo pegue y lo ejecute en el cuadro de diálogo Ejecutar de Windows, en Terminal Windows o en PowerShell. Microsoft vio la técnica por primera vez en correos de phishing a partir de marzo de 2024; desde entonces ha llegado a través de anuncios maliciosos en sitios de películas gratuitas, sitios web legítimos comprometidos y páginas que suplantan a marcas conocidas. Las cargas útiles incluyen Lumma Stealer, que Microsoft considera el más prolífico, además de XWorm, AsyncRAT, NetSupport y, en macOS, Atomic macOS Stealer. Se han vendido a delincuentes «generadores de ClickFix» listos para usar por entre 200 y 1500 dólares estadounidenses al mes.

## ¿Con qué frecuencia ocurre?

- En el **Microsoft Digital Defense Report 2025**, un gráfico de los métodos de acceso inicial observados en las notificaciones de Microsoft Defender Experts sitúa **ClickFix en el 47 %**, por delante del phishing, con el 35 %. El informe abarca de julio de 2024 a junio de 2025. Cuenta aquello sobre lo que se notificó al servicio de detección gestionada de Microsoft, no todos los ataques del mundo.
- La publicación de Microsoft de agosto de 2025 describe campañas «dirigidas a miles de dispositivos empresariales y de usuarios finales de todo el mundo cada día».
- El informe de Microsoft sobre amenazas por correo electrónico del tercer trimestre de 2026 contabilizó **3,1 millones de ataques por correo electrónico protegidos tras un CAPTCHA en septiembre de 2026**, en los que una verificación humana falsa se coloca delante de una página de phishing. Es un uso relacionado del mismo cuadro conocido.

## Variantes que requieren la misma decisión

- **FileFix:** una página falsa de «archivo compartido» te dice que copies una «ruta de archivo», abras el Explorador de archivos, hagas clic en la barra de direcciones y la pegues.
- **macOS:** una página de descarga falsa con un botón de copiar te dice que pegues un comando en Terminal y luego te pide la contraseña del Mac. Microsoft señala que macOS 26.4 y versiones posteriores pueden mostrar en Terminal un aviso de posible malware que bloquea el pegado.
- **CrashFix:** un anuncio de una extensión de navegador lleva a una extensión falsa que bloquea el navegador y luego muestra una «solución» que hay que ejecutar.
- **Sitios de entrevistas falsos** para desarrolladores muestran un «error» y piden al candidato que pegue una solución (consulta [la prueba técnica para hacer en casa](../coding-test/index.html)).

## Para los equipos de TI

Microsoft sugiere desactivar el cuadro de diálogo Ejecutar mediante directivas donde no se necesite, activar el aviso de pegado de varias líneas de Terminal Windows y usar el registro de PowerShell, SmartScreen y la protección de red.
