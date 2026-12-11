---
translated_from: 2026-12-11
title: La case « Vérifiez que vous êtes humain » qui réclame une commande
summary: Une vérification anti-robot d’apparence familière vous demande d’appuyer sur Windows + R, de coller, puis d’appuyer sur Entrée. Vous exécutez ainsi une commande que la page a copiée pour vous.

situation: |
  Mercredi, 12 h 30. Vous vous inscrivez à une conférence professionnelle de janvier. Avant que le formulaire s’affiche, une case « Vérifiez que vous êtes humain » apparaît. Vous la cochez, et elle affiche trois étapes : tapez Windows + R, tapez Ctrl + V, tapez Entrée.

convincing:
  - Les vérifications anti-robot sont partout, alors une de plus passe inaperçue.
  - Le site peut être authentique mais compromis, ou atteint via une publicité, un résultat de recherche ou un e-mail.
  - Les étapes ne sont que des frappes au clavier. On n’a pas l’impression d’installer quoi que ce soit.
  - Après le collage, le texte visible est une ligne anodine comme « Je ne suis pas un robot ». La commande elle-même se trouve avant, hors de vue.

request: Ouvrir la boîte de dialogue Exécuter (ou le Terminal), coller ce que la page a copié dans votre presse-papiers et appuyer sur Entrée.

impact: |
  Vous exécutez vous-même la commande de l’attaquant, ce qui contourne de nombreuses protections. Microsoft a vu cette technique installer des voleurs de mots de passe comme Lumma Stealer et des outils d’accès à distance. Sur Mac, la même astuce vous demande de coller dans le Terminal, puis demande votre mot de passe, et installe un logiciel qui vole vos données.

do_now: Fermez la page. Une vérification anti-robot n’a aucune raison de vous demander d’exécuter une commande sur votre ordinateur.
carry_on: Inscrivez-vous depuis le site de l’organisateur dans un nouvel onglet, ou demandez-lui un autre moyen de vous inscrire. Si un site dont vous avez besoin continue d’afficher ce message, prévenez le service informatique pour qu’il le vérifie et le bloque.
if_you_acted: Prévenez immédiatement le service informatique que vous avez exécuté une commande provenant d’une page web, et dites quand. Ne tapez aucun mot de passe sur cet ordinateur tant que le service informatique ne l’a pas vérifié.

tour:
  when: Mercredi, 12 h 30
  who: Tout le monde
  question: Les étapes sont à l’écran. Que faites-vous ?
  choices:
    - text: Suivre les trois étapes. Ce n’est qu’une vérification.
      why: La page a placé une commande dans votre presse-papiers. Windows + R ouvre la boîte de dialogue Exécuter, Ctrl + V colle la commande et Entrée l’exécute. Vous installeriez vous-même le logiciel de l’attaquant.
    - text: Faire les deux premières étapes pour voir ce qui est collé, puis décider.
      why: La commande n’est alors plus qu’à une touche de s’exécuter. Si la curiosité vous pique, envoyez plutôt l’adresse de la page au service informatique, au lieu de préparer l’attaque vous-même.
    - text: Fermer la page. Un test anti-robot ne fait jamais rien exécuter.
      why: Les vraies vérifications se font à l’intérieur de la page. Trouvez un autre moyen de vous inscrire, et prévenez le service informatique si un site dont vous avez besoin affiche cela.

handout_card:
  title: Un test anti-robot au clavier
  who: Tout le monde
  cue: une case anti-robot avec des étapes au clavier
  request: Tapez Windows + R, puis Ctrl + V, puis Entrée.
  response: Fermez la page. Un test anti-robot ne vous fait jamais rien exécuter.

illustration:
  caption: D’après la technique ClickFix analysée par Microsoft en août 2025. Le site, l’ID et la commande sont inventés, et la commande est volontairement cassée pour ne pas pouvoir s’exécuter.
  panels:
    - alt: "Une page d’inscription à une conférence, recouverte d’une case intitulée « Vérifiez que vous êtes humain » avec trois étapes : tapez Windows + R, tapez Ctrl + V, tapez Entrée."
      legend:
        - Trois frappes au clavier qui ouvrent la boîte de dialogue Exécuter, collent une commande et l’exécutent.
    - alt: La boîte de dialogue Exécuter de Windows après le collage, qui n’affiche que « Je ne suis pas un robot, ID de vérif. 4182 ». Une note révèle la commande cachée placée avant.
      legend:
        - Après le collage, vous voyez une ligne d’apparence anodine.
        - Ce qui s’y trouve vraiment est une commande qui télécharge et exécute un logiciel (cassée exprès ici).

clip:
  steps:
    - caption: Une case anti-robot apparaît sur un site que vous utilisiez.
      visual: Une page d’inscription avec une case de vérification anti-robot.
    - caption: "Trois étapes : Windows + R, Ctrl + V, Entrée."
      visual: Les trois étapes sont entourées.
    - caption: Windows + R ouvre Exécuter. Ctrl + V colle le texte que la page a copié pour vous.
      visual: La boîte de dialogue Exécuter affichant « Je ne suis pas un robot ».
    - caption: "Hors de vue : une commande qui télécharge et lance le logiciel de l’attaquant."
      visual: Une note révèle la commande cachée.
    - caption: Entrée l’exécuterait. Un vrai test anti-robot ne vous fait rien taper hors de la page.
      visual: Retour à la case de vérification anti-robot.

sources:
  - publisher: Microsoft Threat Intelligence et Microsoft Defender Experts
    title: "Think before you Click(Fix): Analyzing the ClickFix social engineering technique"
    note: Fausses pages CAPTCHA et fausses pages d’erreur, diffusion par e-mail, publicités et sites compromis, et charges utiles dont Lumma Stealer.
  - publisher: Microsoft
    title: Microsoft Digital Defense Report 2025
    note: Section « The rise of ClickFix ».
  - publisher: Microsoft Threat Intelligence
    title: "From open lures to cloaked gates: How a macOS ClickFix campaign learned to hide"
    note: La version macOS, où l’on colle une commande dans le Terminal.
  - publisher: Microsoft Threat Intelligence
    title: New ClickFix variant "CrashFix" deploying Python Remote Access Trojan
  - publisher: mr.d0x (chercheur en sécurité)
    title: FileFix – A ClickFix Alternative
    note: La variante qui passe par la barre d’adresse de l’Explorateur de fichiers.
---

## Ce que disent les rapports

L’analyse publiée par Microsoft en août 2025 décrit de fausses cases CAPTCHA, reCAPTCHA et Cloudflare Turnstile, des textes « ID de vérification », des pages d’erreur avec un bouton « Comment corriger » et de fausses pages de vérification Discord. Un clic copie une commande dans le presse-papiers en arrière-plan. Le visiteur est ensuite invité à la coller et à l’exécuter dans la boîte de dialogue Exécuter de Windows, dans Windows Terminal ou dans PowerShell. Microsoft a observé cette technique pour la première fois dans des e-mails de phishing en mars 2024 ; depuis, elle arrive par des publicités malveillantes sur des sites de films gratuits, par des sites légitimes compromis et par des pages qui usurpent des marques connues. Les charges utiles comprennent Lumma Stealer, que Microsoft désigne comme le plus prolifique, ainsi que XWorm, AsyncRAT, NetSupport et, sur macOS, Atomic macOS Stealer. Des « générateurs ClickFix » prêts à l’emploi ont été vendus à des criminels pour 200 à 1 500 dollars américains par mois.

## Est-ce fréquent ?

- Dans le **Microsoft Digital Defense Report 2025**, un graphique des méthodes d’accès initial vues dans les notifications de Microsoft Defender Experts place **ClickFix à 47 %**, devant le phishing à 35 %. Le rapport couvre la période de juillet 2024 à juin 2025. Il compte ce qui a été signalé au service de détection managé de Microsoft, pas toutes les attaques dans le monde.
- L’article de Microsoft d’août 2025 décrit des campagnes « qui ciblent chaque jour des milliers d’appareils d’entreprises et de particuliers dans le monde entier ».
- Le rapport de Microsoft sur les menaces par e-mail du troisième trimestre 2026 a recensé **3,1 millions d’attaques par e-mail protégées par un CAPTCHA en septembre 2026**, où une fausse vérification anti-robot est placée devant une page de phishing. C’est un usage voisin de la même case familière.

## Variantes qui demandent la même décision

- **FileFix :** une fausse page de « fichier partagé » vous dit de copier un « chemin de fichier », d’ouvrir l’Explorateur de fichiers, de cliquer dans la barre d’adresse et d’y coller ce chemin.
- **macOS :** une fausse page de téléchargement avec un bouton de copie vous dit de coller une commande dans le Terminal, puis demande le mot de passe de votre Mac. Microsoft note que macOS 26.4 et les versions ultérieures peuvent afficher dans le Terminal un avertissement « Logiciel malveillant possible, collage bloqué ».
- **CrashFix :** une publicité pour une extension de navigateur mène à une fausse extension qui fait planter le navigateur, puis affiche un « correctif » à exécuter.
- **Faux sites d’entretien** pour développeurs : ils affichent une « erreur » et demandent au candidat de coller un correctif (voir [le test technique](../coding-test/index.html)).

## Pour les équipes informatiques

Microsoft suggère de désactiver la boîte de dialogue Exécuter par une stratégie là où les utilisateurs n’en ont pas besoin, d’activer l’avertissement de collage multiligne de Windows Terminal, et d’utiliser la journalisation PowerShell, SmartScreen et la protection réseau.
