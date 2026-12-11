---
translated_from: 2026-12-11
title: Le test technique qui s’exécute sur votre ordinateur portable
summary: Un recruteur envoie à un développeur un projet à cloner et à exécuter dans le cadre d’une évaluation technique. L’exécuter, ou faire confiance à son dossier dans l’éditeur, lance son code sur votre ordinateur portable professionnel.

situation: |
  Mercredi, 16 h 20. Un recruteur d’une société de trading en pleine croissance échange avec vous depuis deux semaines. Après un premier entretien sympathique, il vous envoie un test technique à faire chez vous : cloner un dépôt, exécuter `npm install && npm test` et renvoyer le résultat d’ici vendredi. Vous l’ouvrez dans VS Code sur votre ordinateur portable professionnel, et l’éditeur vous demande si vous faites confiance aux auteurs des fichiers de ce dossier.

convincing:
  - Le processus de recrutement semble réel, avec un recruteur, des échanges techniques, un exercice et des relances.
  - Exécuter un projet est exactement ce qu’un test de code vous demande de faire.
  - La partie malveillante se cache là où les relecteurs regardent rarement, par exemple dans un fichier `.vscode/tasks.json` configuré pour s’exécuter à l’ouverture du dossier, dans une bibliothèque minifiée ou dans un script d’installation.
  - L’ordinateur d’un développeur contient ce que veulent les attaquants, notamment l’accès au code source, des clés cloud, des fichiers `.env`, des données de gestionnaire de mots de passe et des portefeuilles de cryptomonnaies.

request: Cloner un projet inconnu et l’exécuter, ou faire confiance à son dossier dans votre éditeur, sur votre ordinateur portable professionnel.

impact: |
  Faire confiance au dossier ou exécuter le projet lance une porte dérobée. Microsoft cite OtterCookie, InvisibleFerret et BeaverTail parmi les logiciels malveillants utilisés. Ce logiciel vole les fichiers `.env`, les clés et les mots de passe enregistrés, enregistre les frappes au clavier, prend des captures d’écran et reste installé sur la machine. Depuis l’ordinateur d’un développeur, les attaquants peuvent atteindre le code source, les systèmes de build et les comptes cloud.

do_now: N’ouvrez pas le projet sur votre ordinateur portable professionnel. Demandez au recruteur une présentation commentée, ou utilisez un environnement isolé approuvé pour le code externe.
carry_on: Lire le code dans le navigateur ne pose pas de problème ; c’est l’exécuter qui est risqué. Un vrai employeur acceptera une présentation commentée en partage d’écran ou un autre format. Dans tous les cas, signalez cette approche à l’informatique ou à la sécurité, car vos collègues reçoivent peut-être les mêmes messages.
if_you_acted: Prévenez maintenant l’informatique ou la sécurité, en indiquant le dépôt que vous avez ouvert et quand, et suivez leurs consignes pour déconnecter la machine. Partez du principe que les clés, jetons et mots de passe présents sur cet ordinateur doivent être changés.

tour:
  when: Mercredi, 16 h 20
  who: Ingénierie
  question: VS Code vous demande si vous faites confiance au dossier. Que faites-vous ?
  choices:
    - text: Faire confiance et lancer les tests. C’est une candidature, pas un e-mail de phishing.
      why: Faire confiance au dossier peut suffire, car une tâche configurée pour s’exécuter à l’ouverture du dossier démarre aussitôt. La conversation d’embauche était le leurre.
    - text: L’ouvrir en Mode restreint, lire le code, puis décider.
      why: Le Mode restreint aide, et lire est plus sûr qu’exécuter. Mais vous manipulez quand même le code d’un attaquant sur une machine qui a accès à l’entreprise, et le test finira par vous demander de l’exécuter.
    - text: Le garder hors du portable pro. Demander une démo commentée, ou utiliser un environnement isolé approuvé.
      why: C’est votre ordinateur professionnel qui les intéresse. Un environnement jetable ou une présentation en direct vous permet de montrer vos compétences sans livrer l’accès à l’entreprise.

handout_card:
  title: Un test de code à lancer
  who: Développeurs et ingénieurs
  cue: un projet de recruteur à cloner et lancer, ou « faire confiance à ce dossier ? »
  request: Lancez le projet et envoyez-nous le résultat.
  response: Pas sur votre ordinateur pro. Demandez une démo commentée ou un environnement isolé approuvé.

illustration:
  caption: D’après les rapports de Microsoft sur Contagious Interview (mars 2026) et sur des dépôts d’évaluation malveillants (février 2026). Les noms et les adresses sont inventés.
  panels:
    - alt: Un message de « Maya Lindqvist, chargée de recrutement chez Helix Quant » qui demande de cloner un dépôt et d’exécuter « npm install && npm test ».
      legend:
        - On vous demande d’exécuter leur projet sur votre machine.
        - Un recruteur crédible et un processus d’embauche en plusieurs étapes.
    - alt: Un éditeur de code affichant un fichier tasks.json avec « runOn » réglé sur « folderOpen », et une boîte de dialogue qui demande « Faites-vous confiance aux auteurs des fichiers de ce dossier ? »
      legend:
        - Une tâche configurée pour s’exécuter dès l’ouverture du dossier.
        - Un seul clic sur « Oui, je fais confiance » peut suffire à la lancer.

clip:
  steps:
    - caption: Après l’entretien, le recruteur vous envoie un test à faire chez vous.
      visual: Le message d’un recruteur avec un lien vers un dépôt.
    - caption: Il faut cloner leur projet et *l’exécuter* sur votre machine.
      visual: La commande « npm install && npm test » est entourée.
    - caption: "Vous l’ouvrez dans l’éditeur : faites-vous confiance aux auteurs ?"
      visual: Un éditeur de code avec une boîte de dialogue de confiance.
    - caption: "Dedans : une tâche lancée dès l’ouverture du dossier."
      visual: La ligne « runOn » « folderOpen » est entourée.
    - caption: Faites confiance, et leur code tourne sur votre portable pro, avec vos clés et vos accès.
      visual: Le bouton de confiance est entouré.

sources:
  - publisher: Microsoft Defender Experts et Microsoft Defender Security Research Team
    title: "Contagious Interview: Malware delivered through fake developer job interviews"
    note: Processus de recrutement en plusieurs étapes, dépôts sur GitHub, GitLab et Bitbucket, et invitation à faire confiance à l’auteur du dépôt dans VS Code. Campagne active depuis au moins décembre 2022.
  - publisher: Microsoft Security Blog
    title: Developer-targeting campaign using malicious Next.js repositories
    note: Une évaluation technique sur le thème du recrutement ; exécution via tasks.json à l’ouverture du dossier, via npm run dev ou au démarrage du serveur.
  - publisher: Jamf Threat Labs
    title: Threat Actors Expand Abuse of Microsoft Visual Studio Code
    note: Faire confiance à un dépôt amène VS Code à exécuter ses tâches, qui téléchargent une porte dérobée sur macOS.
  - publisher: Visual Studio Code
    title: Release notes for version 1.109 (automatic tasks disabled by default)
---

## Ce que disent les rapports

L’analyse publiée par Microsoft en mars 2026 décrit un processus de recrutement en plusieurs étapes : une prise de contact par un recruteur, des échanges techniques, un exercice, puis des relances. Les recruteurs « se font passer pour des recruteurs de sociétés de trading de cryptomonnaies ou de fournisseurs de solutions basées sur l’IA ». On demande aux développeurs de cloner et d’exécuter un paquet ou un dépôt hébergé sur GitHub, GitLab ou Bitbucket. Dans Visual Studio Code, les victimes sont invitées à faire confiance à l’auteur du dépôt. Une fois la confiance accordée, l’éditeur exécute la configuration de tâches du dépôt, qui récupère une porte dérobée. Microsoft suit cette campagne depuis au moins décembre 2022 ; elle vise des développeurs chez des fournisseurs de solutions pour entreprises et dans des sociétés de médias et de communication.

Les logiciels malveillants cités par Microsoft comprennent OtterCookie (le plus courant), InvisibleFerret, BeaverTail et FlexibleFerret. Ils volent les fichiers `.env`, les phrases de récupération des portefeuilles, les fichiers de gestionnaires de mots de passe et les clés, enregistrent les frappes au clavier, prennent des captures d’écran et surveillent le presse-papiers. Une variante utilise un faux site d’entretien qui affiche une « erreur » et demande au candidat de coller une commande pour la corriger : c’est le schéma [ClickFix](../clickfix/index.html).

Un autre article de Microsoft, de février 2026, montre le même leurre avec trois déclencheurs : une entrée `.vscode/tasks.json` avec `runOn: "folderOpen"`, une bibliothèque modifiée qui s’exécute avec `npm run dev`, et du code qui s’exécute au démarrage du serveur. Jamf Threat Labs a signalé la même technique VS Code sur macOS en janvier 2026.

## Ce qui a changé dans les outils

VS Code 1.109 (février 2026) a désactivé par défaut les tâches automatiques. Cela ferme une voie, mais les versions plus anciennes, les paramètres modifiés et la simple consigne d’exécuter `npm install` ou les tests exécutent toujours le code du projet. La règle par défaut reste la même pour les employés : le code externe ne s’exécute pas sur l’ordinateur portable professionnel.

## Pour les responsables d’équipes techniques

Microsoft conseille d’utiliser un environnement jetable et isolé pour les tests de code, et de ne pas utiliser « un poste de travail principal de l’entreprise qui a accès aux identifiants de production ». Proposez à vos équipes un moyen autorisé de le faire (une machine virtuelle jetable ou un espace de travail cloud sans identifiants de l’entreprise), et faites en sorte qu’il soit normal de refuser d’exécuter du code externe sur les machines de travail. Parmi les signaux d’alerte cités par Microsoft figurent les liens raccourcis, les dépôts ou comptes récemment créés, et les demandes de faire confiance à des auteurs inconnus ou de désactiver des outils de sécurité.
