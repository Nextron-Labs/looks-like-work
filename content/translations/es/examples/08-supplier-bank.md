---
translated_from: 2026-12-11
title: Los nuevos datos bancarios del proveedor
summary: Un proveedor al que pagas cada mes responde en un hilo de factura real, dice que ha cambiado de banco y te pide que uses el nuevo IBAN. No hay enlace ni archivo adjunto.

situation: |
  Es viernes, las 11:10, y la última remesa de pagos antes de las fiestas se cierra a mediodía. Lena, de un proveedor de embalajes, responde en el hilo de la factura 20481, la que confirmaste la semana pasada. Sus datos bancarios han cambiado, y te pide que uses el nuevo IBAN para este pago y todos los futuros, y que le confirmes cuando esté programado.

convincing:
  - Es una respuesta en una conversación real, con los nombres, los números de factura y el historial correctos.
  - No hay nada en lo que hacer clic ni nada adjunto, así que los filtros y los hábitos que buscan enlaces no encuentran nada.
  - El buzón puede ser el del propio proveedor, en manos de los atacantes, o una dirección casi idéntica con una letra distinta.
  - Las prisas de fin de año y las ausencias por vacaciones hacen que «confírmalo hoy, por favor» suene razonable.

request: Cambiar los datos bancarios del proveedor y pagar la factura en la nueva cuenta.

impact: |
  El dinero va a una cuenta que controlan los delincuentes y suele moverse enseguida a otras cuentas. El proveedor sigue sin cobrar la factura. El Internet Crime Complaint Center del FBI registró en 2025 24 768 denuncias por compromiso del correo electrónico empresarial (BEC), con unos 3050 millones de dólares estadounidenses en pérdidas declaradas, solo por detrás del fraude de inversiones.

do_now: Retén el pago. Llama al proveedor al número que ya figura en su ficha y sigue el proceso para cambios en los datos de pago.
carry_on: Si el cambio es real, el proveedor te lo confirmará en la llamada y tu proceso actualizará la ficha. Un día de retraso es normal. Que un proveedor se oponga a que lo llames para comprobarlo ya es, en sí, una señal de alarma.
if_you_acted: Llama a tu banco de inmediato y pide que reclamen la devolución del pago; después, avisa a Finanzas y a TI. La rapidez es clave, porque a veces los bancos pueden congelar el dinero que aún no se ha movido a otras cuentas.

tour:
  when: Viernes, 11:10
  who: Finanzas
  question: La remesa de pagos se cierra a mediodía. ¿Qué haces?
  choices:
    - text: Actualizo el IBAN. Es el hilo real y la dirección de siempre de Lena.
      why: Que el hilo sea real es justo lo que hace que funcione. Los atacantes leen el buzón y luego responden en él. El dinero iría a su cuenta.
    - text: Respondo a Lena y le pido que confirme los nuevos datos.
      why: Si el buzón está comprometido, responde el atacante. Microsoft ha visto a atacantes contestar a personas que dudaban de sus correos. Usa otro canal.
    - text: Retengo el pago y llamo al proveedor al número de su ficha.
      why: Ese número ya estaba registrado antes de que apareciera el atacante. Un pequeño retraso es el precio de ir sobre seguro, y tu proceso para cambios en los pagos existe precisamente para esto.

handout_card:
  title: Un proveedor cambia de banco
  who: Finanzas, nóminas, quien apruebe pagos
  cue: una respuesta en un hilo de factura real, a menudo sin enlace ni adjunto
  request: Por favor, usa nuestro nuevo IBAN a partir de este pago.
  response: Retén el pago. Llama al número de la ficha del proveedor.

illustration:
  caption: Basado en el compromiso del correo electrónico empresarial tal como lo describen la Oficina Federal de Ciberseguridad suiza y el FBI. Los nombres, los números de factura y los datos bancarios son inventados; los IBAN no son válidos a propósito.
  panels:
    - alt: Una respuesta de «Lena Hoffmann, Brightline Packaging» en el hilo «RE RE Factura 20481», que dice que sus datos bancarios han cambiado, da un nuevo IBAN y pide confirmación antes de las fiestas.
      legend:
        - Una respuesta en un hilo de factura real y en curso.
        - Nuevos datos bancarios, sin enlace ni adjunto.
        - Un plazo antes de las fiestas.
    - alt: La ficha del proveedor Brightline Packaging, con la cuenta bancaria y el número de teléfono registrados desde antes del correo.
      legend:
        - El número de teléfono que ya estaba registrado. Llama a este.

clip:
  steps:
    - caption: Viernes, última remesa de pagos antes de las fiestas. Responden en un hilo de factura real.
      visual: La respuesta de un proveedor sobre la factura 20481.
    - caption: Mismo proveedor, misma factura, mismas personas. El atacante está leyendo la conversación.
      visual: El asunto del hilo está marcado.
    - caption: "La petición: usar un nuevo IBAN para este pago y todos los futuros."
      visual: El nuevo IBAN está marcado.
    - caption: Un plazo hace que cambiarlo rápido parezca útil.
      visual: La petición de confirmar antes de las fiestas está marcada.
    - caption: Retén el pago. Llama al número que ya figura en la ficha del proveedor.
      visual: La ficha del proveedor, con el número de teléfono registrado marcado.

sources:
  - publisher: Swiss Federal Office for Cybersecurity (BACS)
    title: Business E-Mail Compromise
    note: Página de orientación sin fecha. Describe facturas reenviadas con un IBAN modificado y mensajes que hacen referencia a conversaciones de correo reales, y aconseja verificar «no respondiendo al correo».
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business Email Compromise: The $55 Billion Scam"
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: 2025 Internet Crime Report
    note: Abarca las denuncias recibidas durante el año 2025.
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business E-mail Compromise, E-mail Account Compromise: The 5 Billion Dollar Scam"
    note: Incluye el escenario del «proveedor extranjero», en el que se pide a una empresa con una relación de larga duración con un proveedor que envíe fondos a una cuenta nueva.
  - publisher: Microsoft Threat Intelligence y Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
---

## Lo que dicen los informes

La Oficina Federal de Ciberseguridad suiza describe el patrón con claridad: cuando los atacantes tienen acceso a un buzón de empresa, usan lo que encuentran en él, incluidas facturas reales, para escribir a los contactos del titular de la cuenta. «Las facturas ya recibidas se envían de nuevo con un número IBAN modificado», o con una nota para usar otra cuenta en los pagos futuros. Los mensajes suelen hacer referencia a conversaciones de correo reales, lo que los hace difíciles de detectar. La BACS aconseja comprobar las solicitudes de pago inusuales por teléfono o en persona, «no respondiendo al correo en el que se hizo la solicitud inusual», y, si el dinero ya ha salido, contactar con el banco de inmediato, porque quizá aún se pueda detener la transacción.

El FBI lleva años advirtiendo de los cambios en los pagos a proveedores. Su aviso de servicio público de 2017 describe a una empresa con una «relación de larga duración con un proveedor» a la que se pide que envíe fondos a una cuenta fraudulenta, y a delincuentes que cambian el destino de todos los pagos de facturas futuros. Su aviso de 2024 aconseja usar «canales secundarios y/o autenticación de dos factores para verificar las solicitudes de cambio en los datos de la cuenta».

## ¿Con qué frecuencia ocurre?

- **FBI IC3, 2025 Internet Crime Report** (publicado en abril de 2026, sobre las denuncias recibidas en 2025): 24 768 denuncias por compromiso del correo electrónico empresarial, con unas pérdidas declaradas de 3 046 598 558 dólares estadounidenses, solo por detrás del fraude de inversiones. El IC3 cuenta las denuncias que recibe, sobre todo de Estados Unidos, así que faltan muchos casos de otros países y los que no se denuncian. Como comparación, en 2024 hubo 21 442 denuncias y 2770 millones de dólares estadounidenses.
- **FBI IC3, Recovery Asset Team, 2025:** 3900 incidentes con 1160 millones de dólares estadounidenses en intentos de robo, de los que se congelaron 679 millones de dólares. Por eso, tras un pago por error, la primera llamada debe ser al banco.
- **Microsoft, tercer trimestre de 2026:** unos 6,2 millones de ataques de «suplantación de contactos empresariales» detectados de julio a septiembre de 2026. Los mensajes iniciales genéricos, como «¿Estás en tu puesto?», fueron el 82 % de ellos en julio y agosto, y el 79 % en septiembre.

## La misma decisión en Recursos Humanos y nóminas

El FBI también ha descrito el desvío de nóminas: un mensaje que parece venir de un empleado pide a Recursos Humanos o a nóminas que cambien la cuenta en la que cobra su salario (avisos de servicio público del IC3 de 2018, 2019 y abril de 2025). La respuesta es la misma: confirma a través de un contacto que ya tengas y sigue el proceso de cambios.

## Por qué funciona este consejo

Si respondes al correo, tu respuesta le llega a quien controle el buzón. El número de la ficha del proveedor ya estaba ahí antes de que apareciera el atacante, así que con él llegas al proveedor real.
