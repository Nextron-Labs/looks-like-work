---
translated_from: 2026-12-11
title: El paquete que pide una pequeña tasa
summary: Mientras esperas entregas, un SMS dice que un paquete está retenido hasta que pagues una pequeña tasa. Una variante deja un código QR para escanear.

situation: |
  Es viernes, las 17:45. Has pedido regalos, y algo para la fiesta de la oficina. Un SMS dice que no se pudo entregar un paquete porque hay una tasa de reenvío de 1,99 € sin pagar y que, si no la pagas en 24 horas, se devolverá. Unos días después, un aviso en tu puerta te pide que escanees un código QR para elegir una nueva hora de entrega.

convincing:
  - En diciembre, casi todo el mundo espera algún paquete.
  - El importe es tan pequeño que no parece que valga la pena comprobarlo.
  - Llega a tu teléfono, donde es difícil revisar las direcciones y a menudo lo miras sobre la marcha.
  - Un código QR oculta por completo la dirección hasta que lo escaneas.

request: Pagar una pequeña tasa, o escanear un código, e introducir los datos de la tarjeta o una contraseña en la página que se abre.

impact: |
  La tasa es una forma de conseguir tu número de tarjeta, tu dirección y, a veces, el código de confirmación de tu banco. Las páginas de entrega falsas también pueden pedir contraseñas del correo o del trabajo, y en un teléfono del trabajo una contraseña robada puede dar acceso al correo de la empresa.

do_now: Comprueba el pedido original o abre tú la app del transportista.
carry_on: El número de seguimiento que aparece en la confirmación del pedido de la tienda muestra el estado real. Denuncia el SMS como spam en tu teléfono y no lo respondas.
if_you_acted: Llama a la entidad emisora de tu tarjeta para bloquearla. Si introdujiste una contraseña, cámbiala, y avisa a TI si era de una cuenta o de un teléfono del trabajo.

tour:
  when: Viernes, 17:45
  who: Todo el mundo, en el teléfono
  question: Solo son 1,99 €. ¿Qué haces?
  choices:
    - text: Lo pago. Cuesta menos que un café, y los regalos importan.
      why: La tasa es el cebo, y los datos de tu tarjeta, la presa. La página recoge tu número de tarjeta y puede pedirte el código de confirmación de tu banco.
    - text: Respondo STOP para que me dejen en paz.
      why: Si respondes, el remitente sabe que tu número está activo. En lugar de eso, denuncia el SMS como spam y comprueba tu pedido por tu cuenta.
    - text: Abro por mi cuenta la página del pedido en la tienda o la app del transportista y lo compruebo.
      why: Si de verdad hay algo retenido, lo verás ahí. Se tarda treinta segundos y no cuesta nada.

illustration:
  caption: Basado en las advertencias de la Comisión Federal de Comercio de EE. UU. sobre SMS de entregas y códigos QR. El remitente, la dirección y el código QR son inventados, y el código QR no funciona.
  panels:
    - alt: Un SMS de un número desconocido que dice que no se pudo entregar un paquete, que hay una tasa de reenvío de 1,99 € sin pagar y que hay que pagarla en 24 horas en un enlace.
      legend:
        - Una tasa pequeña, tan pequeña que no parece que valga la pena comprobarla.
        - Un plazo para que ni siquiera lo compruebes.
    - alt: Un aviso de «No te encontramos en casa» con un código QR marcado como EJEMPLO y el texto «Escanea para elegir una nueva hora de entrega».
      legend:
        - Un código QR oculta la dirección hasta que lo escaneas. Este es un ejemplo que no funciona.

clip:
  steps:
    - caption: Diciembre. Esperas paquetes y un SMS dice que uno está retenido.
      visual: Un SMS sobre un paquete no entregado.
    - caption: "La tasa es mínima. De eso se trata: no parece que valga la pena comprobarlo."
      visual: La tasa de 1,99 € está marcada.
    - caption: Un plazo mete presión. La página que se abre pide los datos de tu tarjeta.
      visual: El plazo de 24 horas está marcado.
    - caption: Otra variante deja un aviso con un código QR. La dirección no se ve hasta que lo escaneas.
      visual: Un aviso de entrega fallida con un código QR marcado como EJEMPLO.
    - caption: En ambos casos, mira el pedido original o abre tú la app del transportista.
      visual: El SMS y el aviso, uno al lado del otro.

sources:
  - publisher: Comisión Federal de Comercio de EE. UU.
    title: Think that text message is from USPS? It could be a scam
  - publisher: Comisión Federal de Comercio de EE. UU.
    title: "Data Spotlight: Top text scams of 2024"
  - publisher: Comisión Federal de Comercio de EE. UU.
    title: Scammers hide harmful links in QR codes to steal your information
  - publisher: Comisión Federal de Comercio de EE. UU.
    title: "Scam alert: QR code on an unexpected package"
  - publisher: Anti-Phishing Working Group (APWG)
    title: Phishing Activity Trends Report, 3rd Quarter 2026
---

## Lo que dicen los informes

La FTC describe SMS que dicen venir de un servicio postal o de mensajería, sobre una entrega fallida o un franqueo sin pagar, y que te piden hacer clic y pagar. Si pagas, el estafador obtiene el dinero, tu número de tarjeta y tu dirección. La FTC aconseja comprobar la información de la entrega por tu cuenta, a través de la tienda o del transportista, y denunciar el SMS como spam.

Los códigos QR hacen lo mismo, pero ocultan la dirección. La FTC ha advertido sobre códigos QR en SMS y correos que alegan una entrega fallida («escanea para reprogramar») y, en enero de 2025, sobre paquetes de regalo inesperados con una nota que pide a quien los recibe escanear un código para saber quién los envía. La página que se abre recoge números de tarjeta y contraseñas, o instala malware en el teléfono.

## ¿Con qué frecuencia ocurre?

- **FTC Data Spotlight (abril de 2025):** los falsos problemas con la entrega de paquetes fueron la estafa por SMS más denunciada de 2024. La clasificación procede de una muestra aleatoria de 1000 denuncias de fraude por SMS de ese año, codificadas a mano por personal de la FTC. Las pérdidas declaradas por estafas por SMS en 2024 fueron de 470 millones de dólares estadounidenses, según las denuncias recibidas en la base de datos Consumer Sentinel de la FTC.
- **APWG, tercer trimestre de 2026 (publicado el 7 de diciembre de 2026):** se contabilizaron 1 241 471 sitios web de phishing únicos de julio a septiembre de 2026. Según los datos de un colaborador (Crane Authentication), la logística y el transporte fueron el segundo sector más atacado, con el 26,3 %, por detrás del software como servicio y el correo web, con el 34,4 %. El APWG atribuye la cuota de la logística sobre todo a los SMS de entregas falsos.
- **Microsoft, tercer trimestre de 2026:** se detectaron en el correo unos 12,1 millones de ataques de phishing con códigos QR de julio a septiembre de 2026, un 67 % menos que en el segundo trimestre. La mayoría llegaron dentro de archivos PDF adjuntos.

## Por qué está en una guía para el trabajo

Mucha gente lee los SMS en el mismo teléfono que usa para el correo del trabajo y para aprobar inicios de sesión. Una estafa de entregas que pide «tu correo para confirmar» puede hacerse con una contraseña del trabajo, y una que instala malware puede llegar a todo lo que alcanza el teléfono.
