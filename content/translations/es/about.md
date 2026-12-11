Esta guía ayuda a quienes no trabajan en TI a reconocer el phishing que parece trabajo normal: un archivo compartido, un enlace de reunión, una prueba de programación, una llamada de «TI», los nuevos datos bancarios de un proveedor. Cada ejemplo parte de una situación que reconocerías, explica por qué resulta convincente y da una sola cosa que hacer cuando tienes prisa, además de una forma segura de terminar lo que estabas haciendo.

## Cómo se eligieron los ejemplos

Empezamos por lo más común. El informe de Microsoft sobre amenazas por correo electrónico de julio a septiembre de 2026 marca la referencia para el correo, y los demás informes que se citan más abajo completan el panorama de llamadas, SMS y pagos. Después mantuvimos algunos casos dirigidos, como la prueba de programación del reclutador, la videollamada con deepfake y la app conectada al CRM, porque cada uno enseña una decisión que los casos comunes no enseñan.

Los ejemplos se agrupan por la **decisión** a la que te enfrentas, no por la tecnología: antes de iniciar sesión o introducir un código, antes de ejecutar o instalar algo, antes de dejar entrar a alguien y antes de que se mueva dinero. Cómo **llega** el ataque (correo, Teams, teléfono, SMS) y **a quién va dirigido con más frecuencia** se etiquetan por separado, porque la misma decisión aparece en sitios distintos.

Cada ejemplo enlaza a los informes originales, con su fecha de publicación y la fecha en que revisamos la entrada por última vez. Cuando hemos adaptado un caso, lo decimos. Por ejemplo, el escenario de la reunión actualizada traslada a un contexto de ventas un caso comunicado por la Oficina Federal de Ciberseguridad suiza, en el que un supuesto comprador envió un enlace de reunión sustituto. No encontramos ningún informe primario de esa situación de ventas exacta, y la decisión que debe tomar el empleado es la misma. Las citas de fuentes en inglés están traducidas al español.

## Qué es habitual ahora mismo

Cada cifra indica quién la midió, qué contó y cuándo. Estas cifras cuentan cosas distintas, así que no se pueden sumar ni comparar directamente.

- **Volumen de phishing por correo electrónico (Microsoft, publicado el 5 de noviembre de 2026).** Microsoft Defender detectó unos 7300 millones de amenazas de phishing por correo electrónico de julio a septiembre de 2026. En el 94–96 % de los ataques que incluían un enlace o un archivo, el objetivo era un sitio de phishing o una página de inicio de sesión falsa. En septiembre, 3,1 millones de ataques pusieron una «comprobación humana» (CAPTCHA) delante de la página falsa, y Microsoft contabilizó unos 141 000 intentos de llamadas maliciosas por Teams en el trimestre. Son detecciones. No muestran cuántos mensajes se abrieron ni cuántas cuentas cayeron en manos de los atacantes.
- **Páginas de «comprobación humana» (Microsoft Digital Defense Report, octubre de 2025).** En las notificaciones enviadas por el servicio Defender Experts de Microsoft de julio de 2024 a junio de 2025, ClickFix (comprobaciones falsas que te piden pegar un comando) fue la vía más común por la que los atacantes lograron el acceso inicial, con un 47 %, por delante del phishing, con un 35 %.
- **Pérdidas por compromiso del correo electrónico empresarial (FBI IC3, publicado en abril de 2026).** En 2025, el Internet Crime Complaint Center del FBI recibió 24 768 denuncias por compromiso del correo electrónico empresarial, con unas pérdidas declaradas de unos 3050 millones de dólares estadounidenses, frente a las 21 442 denuncias y los 2770 millones de dólares de 2024. Su Recovery Asset Team gestionó unos 3900 incidentes en 2025, que sumaban unos 1160 millones de dólares, y congeló unos 679 millones de dólares. Avisar rápido importa.
- **Tarjetas regalo en el compromiso del correo electrónico empresarial (APWG, publicado el 7 de diciembre de 2026).** En los ataques observados por Fortra, colaborador de datos del APWG, de julio a septiembre de 2026, se pidieron tarjetas regalo en el 55 % de los casos de compromiso del correo electrónico empresarial y transferencias bancarias en el 16 %. El APWG contabilizó 1 241 471 sitios web de phishing únicos en el mismo trimestre.
- **SMS de entregas (FTC de EE. UU., publicado el 14 de abril de 2025).** Los falsos problemas con la entrega de paquetes fueron la estafa por SMS más denunciada de 2024, según la codificación manual, por parte de personal de la FTC, de una muestra aleatoria de 1000 denuncias de fraude por SMS. Las pérdidas declaradas por todas las estafas por SMS en 2024 fueron de 470 millones de dólares estadounidenses.
- **Cuántas organizaciones sufren ataques (Gobierno del Reino Unido, publicado el 30 de abril de 2026).** En la Cyber Security Breaches Survey 2025/2026 del Reino Unido, el 43 % de las empresas declaró una brecha o un ataque en los 12 meses anteriores. El phishing fue, con diferencia, el tipo más común: el 38 % de todas las empresas, es decir, el 88 % de las que declararon alguno.
- **Brechas en las que intervienen personas (Verizon DBIR, publicado el 19 de mayo de 2026).** En las brechas del conjunto de datos de Verizon de 2026, que abarca aproximadamente de noviembre de 2024 a octubre de 2025, intervino una persona (porque la engañaron, cometió un error o hizo un mal uso de su acceso) en el 62 %. La ingeniería social fue el patrón principal en el 16 %.

## Sobre las imágenes y los clips

Todas las pantallas de esta guía son **recreaciones originales**, dibujadas para mostrar la idea, no capturas de un ataque real. Los nombres, las empresas, las direcciones, los números de teléfono, los códigos y los códigos QR son inventados y no funcionan. Los dominios terminan en `.example`, que nunca se puede registrar. Los comandos están escritos de forma segura para que no se ejecuten si se pegan. Los nombres de productos reales, como Microsoft Teams, Zoom o Salesforce, se usan solo para describir lo que ve el personal. Esta guía no está afiliada a esas empresas, y sus logotipos se han omitido a propósito.

El recorrido nunca te pide que escribas una contraseña, un código ni nada más. Las pantallas de inicio de sesión y de aprobación son siempre imágenes.

Los clips breves se hacen con las mismas imágenes. No tienen sonido, los subtítulos forman parte de la imagen y cada uno tiene debajo una versión en texto.

## Mantenerla al día

Cada ejemplo muestra la fecha de su última revisión. Los enlaces se comprobaron por última vez el 11 de diciembre de 2026. Esta edición es para 2027. Si algo está desactualizado, o has visto una variante de estos ataques que merezca incluirse, díselo al equipo que mantiene esta guía.

## Usarla en tu organización

La guía es de código abierto con licencia MIT, y sus fuentes (Atkinson Hyperlegible Next y Mono) tienen la licencia SIL Open Font License. Para usarla en otro sitio, haz un fork del repositorio, configura tu contacto para avisos en `config.yaml` y vuelve a generarla. El README explica cómo hacerlo y cómo añadir o actualizar un ejemplo.
