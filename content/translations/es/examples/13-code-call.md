---
translated_from: 2026-12-11
title: La llamada de TI que te pide el código
summary: Alguien que dice llamar del «soporte técnico» te cuenta que te están pasando a una nueva configuración de seguridad y te pide que le leas el código que te acaba de llegar.

situation: |
  Tu teléfono muestra un SMS: «Tu código de acceso es 482913. No lo compartas con nadie». Segundos después llama el «Soporte técnico». Están pasando a todo el mundo a una nueva configuración de seguridad y necesitan que les leas el código para terminar.

convincing:
  - El código viene de verdad del sistema de inicio de sesión de tu empresa. El atacante lo ha provocado con tu contraseña o con una solicitud de restablecimiento.
  - Quien llama suena como alguien de TI y usa el lenguaje de un proyecto real.
  - Algunas variantes, en cambio, te envían a una página que imita la página de inicio de sesión de tu empresa.

request: Leer en voz alta un código de un solo uso o aprobar una solicitud de inicio de sesión que no has hecho tú.

impact: |
  El código completa el inicio de sesión del atacante o registra su teléfono como tu segundo factor. Grupos como Scattered Spider lo han usado para entrar en empresas y pasar después al robo de datos y al ransomware.

do_now: No compartas el código. Cuelga y llama al soporte técnico a través del directorio de la empresa.
carry_on: Un equipo de TI de verdad nunca te pide que le leas un código. Si un cambio de seguridad es real, se anunciará y lo harás tú. Rechaza cualquier solicitud de inicio de sesión que no hayas hecho tú.
if_you_acted: Llama ahora al soporte técnico usando el directorio. Di que compartiste un código, cuándo y qué te dijo quien llamó. Pueden restablecer tu inicio de sesión y quitar los dispositivos que no añadiste tú.

illustration:
  caption: Basado en el aviso conjunto sobre Scattered Spider (CISA, FBI y socios) y en las recomendaciones del NCSC del Reino Unido de 2025. El número y el código son inventados.
  panels:
    - alt: Un teléfono que muestra un SMS «Tu código de acceso es 482913. No lo compartas con nadie» y una llamada del «Soporte técnico» que te pide que leas el código en voz alta.
      legend:
        - Un código auténtico, provocado por el atacante.
        - La petición es que lo leas en voz alta.

sources:
  - publisher: CISA, FBI y socios internacionales
    title: Scattered Spider (AA23-320A)
  - publisher: UK National Cyber Security Centre
    title: Incidents impacting retailers – recommendations from the NCSC
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Verificación de quien llama al soporte técnico.
---

## Lo que dicen los informes

El aviso conjunto sobre Scattered Spider, publicado por primera vez por la CISA y el FBI en noviembre de 2023 y revisado en julio de 2025 con socios de Australia, Canadá y el Reino Unido, describe cómo el grupo se hace pasar «por personal de TI y/o de soporte técnico de la empresa mediante llamadas telefónicas o mensajes SMS» para conseguir códigos de un solo uso, presionar a los empleados para que aprueben repetidas solicitudes de MFA o trasladar su número de teléfono a una SIM que controlan los atacantes.

## La otra cara de la misma llamada

El patrón también funciona a la inversa. Los atacantes llaman al **soporte técnico** haciéndose pasar por un empleado que ha perdido el teléfono y piden que le restablezcan la contraseña o le den de alta un nuevo dispositivo de MFA. Tras los ataques de 2025 contra comercios minoristas del Reino Unido, el NCSC aconsejó a las organizaciones revisar cómo autentica el soporte técnico al personal «antes de restablecer contraseñas, especialmente las de quienes tienen privilegios elevados». Mandiant recomienda verificar a todas las personas que llaman, por ejemplo con una comprobación de identidad por vídeo, y devolver la llamada al número registrado.

**Si trabajas en el soporte técnico:** confirma la identidad por un canal distinto y conocido antes de cualquier restablecimiento, y trata la urgencia y el cargo de quien llama como motivos para ir más despacio, no más deprisa.

## Para los equipos de TI

Con la MFA resistente al phishing (llaves de seguridad o claves de acceso) no hay ningún código que leer. Hasta que esté implantada en todas partes, di claramente al personal que TI nunca le pedirá un código, y da al soporte técnico un procedimiento de devolución de llamada que los atacantes no puedan sortear con palabrería.
