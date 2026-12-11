---
translated_from: 2026-12-11
title: La llamada de TI que te pide conectar una aplicación
summary: Alguien que llama de parte de «TI» te guía hasta una página auténtica de Salesforce para que escribas un código y hagas clic en Permitir. Acabas de dar a su aplicación acceso a los datos de la empresa.

situation: |
  Es jueves, 15:30. Alguien de «Soporte de TI» te llama por un problema de sincronización con Salesforce. Es amable y conoce tu nombre y tu equipo. Te pide que abras la página de conexión de Salesforce, escribas el código de ocho dígitos que te lee y, después, hagas clic en **Permitir**. La página es el sitio real de Salesforce.

convincing:
  - "Todo lo que tocas es auténtico: la dirección de Salesforce, la página y el botón Permitir."
  - Que TI te pida arreglar algo juntos es normal, y quien llama puede conocer nombres y herramientas internas.
  - La aplicación tiene un nombre inofensivo. Google vio una llamada «My Ticket Portal».
  - En ningún momento escribes una contraseña en nada sospechoso.

request: Introducir un código de conexión en la página de Salesforce y permitir que una aplicación acceda a tus datos.

impact: |
  La aplicación es una herramienta de exportación de datos modificada. Una vez aprobada, puede sacar registros de clientes de Salesforce con tu acceso, y los atacantes pasan a otros sistemas. Meses después, la empresa recibe una exigencia de extorsión. Google informó de este patrón en 2025 y dijo que una de sus propias instancias de Salesforce se había visto afectada.

do_now: Rechaza la petición y verifícala con tu administrador de Salesforce por tu canal habitual.
carry_on: Si de verdad hay un problema de sincronización, tu administrador o el soporte técnico pueden arreglarlo desde su lado. Avisa de la llamada, con el número y el nombre que usó quien llamaba.
if_you_acted: Dile ahora al equipo de TI y a tu administrador de Salesforce qué aplicación aprobaste, cuándo y desde qué cuenta. Pueden revocar la aplicación y comprobar qué se exportó.

tour:
  when: Jueves, 15:30
  who: Quien tenga acceso a Salesforce
  question: Quien llama te está leyendo el código. ¿Qué haces?
  choices:
    - text: Escribo el código y hago clic en Permitir. Es el sitio real de Salesforce.
      why: El sitio es real, pero la aplicación es suya. Permitirla da a su herramienta tu acceso a los datos de la empresa, sin necesidad de volver a pedirte la contraseña.
    - text: Pregunto el nombre y el equipo de quien llama, y luego sigo.
      why: Quienes llaman vienen preparados con nombres y datos internos. Un nombre no hace que la petición sea segura. Compruébalo por un canal que elijas tú.
    - text: Rechazo, cuelgo y lo consulto yo con mi administrador de Salesforce.
      why: Conectar una aplicación es decisión de tu administrador, no algo que se haga durante una llamada entrante. Te puede decir en un minuto si es real.

illustration:
  caption: Basado en los informes de Google Threat Intelligence Group sobre phishing por voz y robo de datos de Salesforce (junio de 2025). Quien llama, el número y el código son inventados.
  panels:
    - alt: Una llamada telefónica de «Soporte de TI» en la que quien llama dice que está arreglando un problema de sincronización con Salesforce y te pide abrir la página de conexión y escribir un código.
      legend:
        - Alguien que llama y dice ser de TI.
        - La petición es abrir la página de conexión y escribir su código.
    - alt: Una página de Salesforce titulada «Conectar una aplicación» con un código de ocho dígitos introducido y, después, «¿Permitir el acceso? My Ticket Portal podrá acceder y gestionar sus datos, y hacer solicitudes en todo momento», con los botones Denegar y Permitir.
      legend:
        - La dirección auténtica de Salesforce.
        - Elegir «Permitir» da a su aplicación acceso continuo a tus datos.

clip:
  steps:
    - caption: «Soporte de TI» llama por un fallo al sincronizar Salesforce.
      visual: Una llamada entrante de Soporte de TI.
    - caption: Te pide abrir la página de conexión y escribir un código que te lee.
      visual: La petición de quien llama está marcada.
    - caption: Es la página real de Salesforce. Nada parece raro.
      visual: La página de conexión de Salesforce con la barra de direcciones marcada.
    - caption: El código y «Permitir» conectan *su* aplicación a tu cuenta.
      visual: La sección de permitir el acceso está marcada.
    - caption: Su herramienta ya puede exportar datos de clientes con tu acceso. Suele haber extorsión.
      visual: La llamada y la página, una al lado de la otra.

sources:
  - publisher: Google Threat Intelligence Group
    title: "The Cost of a Call: From Voice Phishing to Data Extortion"
    note: Alguien que se hace pasar por soporte de TI guía al empleado para que apruebe una aplicación Data Loader modificada; robo de datos y extorsión posterior.
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Verificación en el soporte técnico y ajustes de Salesforce para administradores.
  - publisher: Salesforce
    title: Protect Your Salesforce Environment from Social Engineering Threats
---

## Lo que dicen los informes

Google Threat Intelligence Group (GTIG) informó en junio de 2025 de que un grupo al que denomina UNC6040 llamaba a empleados haciéndose pasar por soporte de TI. Quien llamaba guiaba al empleado hasta la página de configuración de aplicaciones conectadas de Salesforce y le hacía introducir un código de conexión. Así se aprobaba una versión modificada de Data Loader de Salesforce, en algunos casos llamada «My Ticket Portal». Los atacantes también usaban una página de phishing que imitaba al proveedor de inicio de sesión de la empresa y pedían contraseñas y códigos de MFA. Los objetivos solían ser empleados de sucursales angloparlantes de empresas multinacionales.

Los datos se exportaban poco después. En un caso, el atacante obtuvo alrededor del 10 % de los datos antes de ser detectado. Meses después, otro grupo, al que GTIG denomina UNC6240 y que decía ser «ShinyHunters», exigió un pago en bitcoins en un plazo de 72 horas. En una actualización de agosto de 2025, GTIG indicó que una de las instancias de Salesforce de la propia Google se había visto afectada en junio de 2025. GTIG afirmó que no intervino ninguna vulnerabilidad de Salesforce en ninguno de los casos que observó. Los atacantes dependían por completo de la aprobación del empleado.

No confundir con el robo de tokens OAuth de la integración de Salesloft Drift en agosto de 2025, que también afectó a datos de Salesforce pero no requirió ninguna acción de los empleados.

## Para administradores de Salesforce

Entre las recomendaciones de Mandiant están denegar por defecto las aplicaciones conectadas mediante API Access Control, quitar el permiso «API activada» de los perfiles que no lo necesiten, restringir quién puede gestionar las aplicaciones conectadas y aplicar intervalos de IP de inicio de sesión en cada solicitud. Para el soporte técnico, Mandiant recomienda verificar a quien llama, devolver la llamada al número registrado y, en las llamadas que dicen venir de un proveedor, colgar y ponerse en contacto con el gestor de cuenta del proveedor.

## Por qué funciona este consejo

Conectar una aplicación nueva a un sistema de la empresa es tarea de un administrador. Devolver la petición al administrador, por un canal que elijas tú, saca a quien llama del proceso.
