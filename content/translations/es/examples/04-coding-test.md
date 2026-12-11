---
translated_from: 2026-12-11
title: La prueba técnica que se ejecuta en tu portátil
summary: Un reclutador envía a un desarrollador un proyecto para clonar y ejecutar como prueba técnica. Al ejecutarlo, o al confiar en su carpeta en el editor, su código se ejecuta en tu portátil del trabajo.

situation: |
  Es miércoles, 16:20. Una reclutadora de una empresa de trading en pleno crecimiento lleva dos semanas hablando contigo. Tras una primera entrevista cordial, te envía una prueba técnica para hacer en casa: clonar un repositorio, ejecutar `npm install && npm test` y enviar el resultado para el viernes. Lo abres en VS Code en tu portátil del trabajo, y el editor te pregunta si confías en los autores de los archivos de esta carpeta.

convincing:
  - El proceso de selección parece real, con reclutador, conversaciones técnicas, una tarea y seguimientos.
  - Ejecutar un proyecto es exactamente lo que te pide una prueba técnica.
  - La parte dañina se esconde donde los revisores rara vez miran, como un `.vscode/tasks.json` configurado para ejecutarse al abrir la carpeta, una biblioteca minificada o un script de instalación.
  - El portátil de un desarrollador contiene lo que buscan los atacantes, como acceso al código fuente, claves de la nube, archivos `.env`, datos del gestor de contraseñas y carteras de criptomonedas.

request: Clonar un proyecto desconocido y ejecutarlo, o confiar en su carpeta en tu editor, en tu portátil del trabajo.

impact: |
  Confiar en la carpeta o ejecutar el proyecto pone en marcha una puerta trasera. Microsoft cita OtterCookie, InvisibleFerret y BeaverTail entre el malware utilizado. Roba archivos `.env`, claves y contraseñas guardadas, registra las pulsaciones de teclado, hace capturas de pantalla y se queda en el equipo. Desde el portátil de un desarrollador, los atacantes pueden llegar al código fuente, a los sistemas de compilación y a las cuentas en la nube.

do_now: No abras el proyecto en el portátil del trabajo. Pide al reclutador una revisión en directo, o usa un entorno aislado aprobado para código externo.
carry_on: Leer el código en el navegador no es un problema; ejecutarlo es el riesgo. Una empresa que contrata de verdad aceptará una revisión en directo compartiendo pantalla u otro formato. Avisa en cualquier caso al equipo de TI o de seguridad de este contacto, porque puede que tus compañeros estén recibiendo los mismos mensajes.
if_you_acted: Díselo ahora al equipo de TI o de seguridad, indicando el repositorio que abriste y cuándo, y sigue sus instrucciones sobre la desconexión. Da por hecho que hay que cambiar las claves, los tokens y las contraseñas de ese portátil.

tour:
  when: Miércoles, 16:20
  who: Ingeniería
  question: VS Code te pregunta si confías en la carpeta. ¿Qué haces?
  choices:
    - text: Confío y ejecuto las pruebas. Es una candidatura de empleo, no un correo de phishing.
      why: Confiar en la carpeta puede bastar, porque una tarea configurada para ejecutarse al abrir la carpeta arranca de inmediato. La conversación sobre el empleo era el señuelo.
    - text: Lo abro en modo restringido, leo el código y luego decido.
      why: El modo restringido ayuda, y leer es más seguro que ejecutar. Pero sigues manejando código del atacante en un equipo con acceso a la empresa, y tarde o temprano la prueba te pedirá que lo ejecutes.
    - text: Lo mantengo fuera del portátil del trabajo. Pido una revisión en directo o uso un entorno aislado aprobado.
      why: Tu portátil del trabajo es el premio. Un entorno desechable o una revisión en directo te permite demostrar lo que sabes hacer sin entregar el acceso de la empresa.

handout_card:
  title: Una prueba técnica que ejecutar
  who: Desarrolladores e ingenieros
  cue: un reclutador pide clonar y ejecutar un proyecto, o «¿confías en la carpeta?»
  request: Ejecuta el proyecto y envíanos el resultado.
  response: Nunca en el portátil del trabajo. Pide una revisión en directo o usa un entorno aislado aprobado.

illustration:
  caption: Basado en los informes de Microsoft sobre Contagious Interview (marzo de 2026) y sobre repositorios maliciosos de pruebas técnicas (febrero de 2026). Los nombres y las direcciones son inventados.
  panels:
    - alt: Un mensaje de «Maya Lindqvist, Responsable de selección en Helix Quant» que pide clonar un repositorio y ejecutar «npm install && npm test».
      legend:
        - La petición es ejecutar su proyecto en tu equipo.
        - Una reclutadora creíble y un proceso de selección en varias fases.
    - alt: Un editor de código que muestra un archivo tasks.json con «runOn» configurado como «folderOpen», y un cuadro de diálogo que pregunta «¿Confía en los autores de los archivos de esta carpeta?»
      legend:
        - Una tarea configurada para ejecutarse en cuanto se abre la carpeta.
        - Un clic en «Sí, confío en los autores» puede bastar para ejecutarla.

clip:
  steps:
    - caption: Una reclutadora te ha entrevistado. Ahora te manda una prueba técnica.
      visual: El mensaje de una reclutadora con el enlace a un repositorio.
    - caption: La prueba te pide clonar su proyecto y *ejecutarlo* en tu equipo.
      visual: El comando «npm install && npm test» está marcado.
    - caption: Lo abres en tu editor. Te pregunta si confías en los autores.
      visual: Un editor de código con un cuadro de diálogo de confianza.
    - caption: Dentro hay una tarea que se ejecuta al abrir la carpeta.
      visual: La línea «runOn» «folderOpen» está marcada.
    - caption: Si confías, su código se ejecuta en tu portátil del trabajo, con tus claves y tu acceso.
      visual: El botón de confianza está marcado.

sources:
  - publisher: Microsoft Defender Experts y Microsoft Defender Security Research Team
    title: "Contagious Interview: Malware delivered through fake developer job interviews"
    note: Proceso de selección por fases, repositorios en GitHub, GitLab y Bitbucket, y un aviso para confiar en el autor del repositorio en VS Code. Activa desde al menos diciembre de 2022.
  - publisher: Microsoft Security Blog
    title: Developer-targeting campaign using malicious Next.js repositories
    note: Una prueba técnica con temática de selección de personal; ejecución mediante tasks.json al abrir la carpeta, npm run dev o el arranque del servidor.
  - publisher: Jamf Threat Labs
    title: Threat Actors Expand Abuse of Microsoft Visual Studio Code
    note: Confiar en un repositorio hace que VS Code ejecute sus tareas, que descargan una puerta trasera en macOS.
  - publisher: Visual Studio Code
    title: Release notes for version 1.109 (automatic tasks disabled by default)
---

## Lo que dicen los informes

El informe de Microsoft de marzo de 2026 describe un proceso de selección por fases: el contacto de un reclutador, conversaciones técnicas, una tarea y después seguimientos. Los reclutadores «se hacen pasar por reclutadores de empresas de trading de criptomonedas o de proveedores de soluciones basadas en IA». A los desarrolladores se les pide clonar y ejecutar un paquete o repositorio alojado en GitHub, GitLab o Bitbucket. En Visual Studio Code, se pide a las víctimas que confíen en el autor del repositorio. Una vez que confían, el editor ejecuta la configuración de tareas del repositorio, que descarga una puerta trasera. Microsoft sigue la campaña desde al menos diciembre de 2022, dirigida a desarrolladores de proveedores de soluciones empresariales y de empresas de medios y comunicación.

El malware que cita Microsoft incluye OtterCookie (el más común), InvisibleFerret, BeaverTail y FlexibleFerret. Roba archivos `.env`, frases semilla de carteras de criptomonedas, archivos de gestores de contraseñas y claves, registra las pulsaciones de teclado, hace capturas de pantalla y vigila el portapapeles. Una variante usa un sitio de entrevistas falso con un «error» y pide al candidato que pegue un comando para solucionarlo, que es el patrón [ClickFix](../clickfix/index.html).

Otra publicación de Microsoft, de febrero de 2026, muestra el mismo señuelo con tres desencadenantes: una entrada en `.vscode/tasks.json` con `runOn: "folderOpen"`, una biblioteca modificada que se ejecuta con `npm run dev` y código que se ejecuta cuando arranca el servidor. Jamf Threat Labs informó de la misma técnica de VS Code en macOS en enero de 2026.

## Qué ha cambiado en las herramientas

VS Code 1.109 (febrero de 2026) desactivó por defecto las tareas automáticas. Eso cierra una vía, pero las versiones anteriores, los ajustes modificados y la simple instrucción de ejecutar `npm install` o las pruebas siguen ejecutando el código del proyecto. La norma segura para los empleados sigue siendo la misma: el código externo no se ejecuta en el portátil del trabajo.

## Para responsables de ingeniería

El consejo de Microsoft es usar un entorno desechable y aislado para las pruebas técnicas y no usar «una estación de trabajo corporativa principal que tenga acceso a credenciales de producción». Ofrece al personal una forma autorizada de hacerlo (una máquina virtual desechable o un espacio de trabajo en la nube sin credenciales de la empresa), y haz que sea normal negarse a ejecutar código externo en equipos del trabajo. Entre las señales de alerta que enumera Microsoft están los enlaces acortados, los repositorios o cuentas de reciente creación y las peticiones de confiar en autores desconocidos o de desactivar herramientas de seguridad.
