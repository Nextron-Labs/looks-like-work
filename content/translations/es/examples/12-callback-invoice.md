---
translated_from: 2026-12-11
title: La factura que quiere que llames
summary: Un correo dice que se ha renovado una suscripción y que te han hecho un cargo. No hay enlace, solo un número al que llamar para cancelar.

situation: |
  Un correo dice que tu plan anual «Data Protection Pro» se ha renovado por 389,99 €. Nunca has oído hablar de él. Para cancelarlo en 24 horas, dice, llama a facturación. El amable agente que te atiende por teléfono te explica que necesita conectarse a tu equipo para tramitar el reembolso.

convincing:
  - Sin enlace ni adjunto, parece inofensivo y pasa los filtros.
  - Un cargo que no reconoces te empuja a actuar rápido.
  - Eres tú quien hace la llamada, así que sientes que tienes el control.

request: Llamar al número y luego instalar una herramienta de acceso remoto o dejar que el agente se conecte para «tramitar un reembolso».

impact: |
  El «agente» toma el control de tu equipo, copia datos rápidamente y después extorsiona a la empresa. En mayo de 2026, el FBI advirtió de que el mismo grupo, si falla el acceso remoto, también envía en persona a falsos técnicos de TI a las oficinas para conectar un dispositivo de almacenamiento.

do_now: No llames al número del correo. Si te preocupa un cargo, revisa por tu cuenta el extracto de tu tarjeta o la web del proveedor.
carry_on: Las suscripciones de la empresa pasan por Compras o por TI, que pueden confirmar en minutos si existe una renovación. Avisa del correo.
if_you_acted: Termina la sesión y avisa ahora mismo a TI de qué herramienta instalaste y cuándo. Deja el equipo encendido y deja que TI lo revise.

illustration:
  caption: Basado en las advertencias del FBI sobre el Silent Ransom Group (mayo de 2025 y mayo de 2026). La empresa, el pedido y el número son inventados.
  panels:
    - alt: Un correo de «SecureBilling Services» que dice «Tu plan anual se ha renovado por 389,99 €», sin enlace, solo con «Llama a facturación» y un número de teléfono para cancelar en 24 horas.
      legend:
        - Un cargo inesperado para que actúes.
        - No hay enlace. La trampa es el número de teléfono.

sources:
  - publisher: FBI
    title: Silent Ransom Group Targeting Law Firms (Private Industry Notification 20250523-001)
  - publisher: FBI
    title: Silent Ransom Group Impersonating IT Personnel through Social Engineering (FLASH-20260526-01)
---

## Lo que dicen los informes

El FBI ha descrito un grupo al que llama Silent Ransom Group (también conocido como Luna Moth) que, desde la primavera de 2023, ataca de forma constante a bufetes de abogados de EE. UU., además de a organizaciones de seguros, finanzas y sanidad. Históricamente, el grupo enviaba correos sobre pequeños cargos de suscripción; para cancelar, la víctima llamaba al número y el «agente» le enviaba por correo un enlace a un software de acceso remoto. Una vez conectado, el grupo copiaba datos rápidamente y después exigía un pago, a veces llamando a empleados y clientes para presionar más.

En mayo de 2026, el FBI informó de que el grupo ahora también llama al personal, o le envía correos para que llame a «TI», y, si la sesión remota falla, envía a una persona a la oficina para conectar un dispositivo de almacenamiento: «el actor de la amenaza le dice a la víctima que necesita hacer una imagen del dispositivo».

## Para TI y responsables de oficina

El FBI recomienda verificar a las visitas y hacer una copia de su documento de identidad, establecer una política clara sobre cómo se identifica TI ante el personal, usar autenticación multifactor (MFA) resistente al phishing y desactivar el acceso remoto y la instalación de unidades externas en los equipos sensibles.

## Por qué está en la guía

Enseña una decisión que los demás ejemplos no enseñan: el paso peligroso es que *tú* hagas la llamada. Un número en un correo inesperado es el número del atacante, por muy oficial que parezca.
