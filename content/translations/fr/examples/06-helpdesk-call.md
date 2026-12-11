---
translated_from: 2026-12-11
title: L’appel du support informatique après le déluge de spams
summary: Votre boîte de réception se remplit soudain d’e-mails d’inscription. Puis « le service informatique » vous appelle sur Teams et propose de régler le problème si vous le laissez prendre le contrôle de votre ordinateur.

situation: |
  Jeudi, 9 h 05. En vingt minutes, des centaines de confirmations d’inscription à des newsletters sont arrivées dans votre boîte de réception. Puis un appel Teams arrive de « Support IT ». Votre interlocuteur a vu le problème et peut le régler tout de suite si vous ouvrez Assistance rapide, saisissez le code qu’on vous donne et l’autorisez à voir votre écran.

convincing:
  - Le spam est bien réel, alors un appel à ce sujet ressemble à un bon service, pas à un démarchage.
  - L’appelant sait ce qui se passe, parce que c’est lui qui l’a provoqué. Le déluge de spams est la mise en scène.
  - Les appels Teams venant de l’extérieur de l’entreprise peuvent porter des noms comme « Helpdesk » ou « Support informatique » ; l’étiquette « Externe » est petite et facile à manquer.
  - Assistance rapide est un véritable outil Microsoft, déjà présent sur la plupart des ordinateurs portables Windows.

request: Lancer Assistance rapide (ou un autre outil d’accès à distance), saisir le code que vous donne l’appelant, et l’autoriser à voir et à contrôler votre écran.

impact: |
  L’appelant obtient votre écran et votre clavier. Microsoft a vu ce scénario mener à l’installation d’outils d’accès à distance, au vol de mots de passe et, en 2024, au déploiement du rançongiciel Black Basta dans toute l’entreprise. Dans un cas décrit par Microsoft en mars 2026, deux employés ont refusé les appels et un troisième a accepté. Une seule acceptation a suffi.

do_now: Refusez l’accès à distance. Contactez le support informatique via l’annuaire de l’entreprise et parlez-lui à la fois des spams et de l’appel.
carry_on: Le vrai support informatique peut traiter le déluge de spams, en général sans toucher à votre ordinateur. S’il a un jour besoin d’un accès à distance, il vous expliquera comment il s’identifie.
if_you_acted: Mettez fin à la session et appelez maintenant le support informatique via l’annuaire. Dites ce que l’appelant a vu ou fait, et si vous avez tapé des mots de passe pendant qu’il était connecté. Laissez l’ordinateur allumé, sauf instruction contraire du service informatique.

tour:
  when: Jeudi, 9 h 05
  who: Tout le monde
  question: L’appelant vous a lu un code. Que faites-vous ?
  choices:
    - text: Saisir le code. Le spam est réel et il propose de le régler.
      why: Le déluge de spams était la mise en scène, et l’appel est l’attaque. Avec le code et « Autoriser », l’appelant voit votre écran, et le contrôle n’est plus qu’à un clic.
    - text: Lui demander de prouver qu’il est de l’informatique, par exemple avec votre numéro d’employé.
      why: Les attaquants disposent souvent de ce genre d’informations. Ne négociez pas lors d’un appel que vous n’avez pas lancé. Raccrochez et contactez vous-même le support informatique.
    - text: Refuser, puis contacter le support informatique via l’annuaire de l’entreprise et signaler les deux.
      why: Vous obtenez une vraie aide pour les spams, et le service informatique apprend l’existence d’une attaque qui vise probablement aussi vos collègues.

handout_card:
  title: Le support appelle pour vos spams
  who: Tout le monde
  cue: un déluge de spams, puis un appel ou chat Teams du « support »
  request: Ouvrez Assistance rapide et saisissez ce code.
  response: Refusez. Contactez vous-même le support via l’annuaire de l’entreprise.

illustration:
  caption: D’après les rapports de Microsoft sur l’usage abusif d’Assistance rapide (mai 2024) et sur de faux appels du support informatique sur Teams (mars et septembre 2026). Les noms et les codes sont inventés.
  panels:
    - alt: Une boîte de réception avec 347 messages non lus, tous des confirmations d’inscription à des newsletters, venant d’expéditeurs différents en quelques minutes.
      legend:
        - Des centaines d’e-mails d’inscription en quelques minutes. Le déluge est la mise en scène.
    - alt: Un appel Teams de « Support IT » marqué Externe, avec un message de chat qui vous demande d’ouvrir Assistance rapide et de saisir le code qu’on va vous donner.
      legend:
        - L’appel vient de l’extérieur de votre entreprise.
        - On vous demande d’ouvrir Assistance rapide et de saisir le code de l’appelant.
    - alt: Assistance rapide qui demande le code de sécurité de l’assistant, puis demande s’il faut autoriser l’assistant à voir votre écran.
      legend:
        - Le code relie l’appelant à votre ordinateur.
        - Choisir « Autoriser » partage votre écran, et le contrôle n’est plus qu’à un clic.

clip:
  steps:
    - caption: Soudain, des centaines d’inscriptions inondent votre boîte.
      visual: Une boîte de réception affichant 347 confirmations de newsletters non lues.
    - caption: Ce déluge est délibéré. C’est la mise en scène de ce qui suit.
      visual: Toute la boîte de réception est entourée.
    - caption: Un appel Teams de « Support IT », marqué Externe.
      visual: Un appel Teams entrant marqué Externe.
    - caption: On propose de régler ça si vous ouvrez Assistance rapide et saisissez un code.
      visual: Le message de chat qui demande Assistance rapide est entouré.
    - caption: Le code et « Autoriser » livrent votre écran. Le contrôle est à un clic.
      visual: Assistance rapide, avec le champ du code et le bouton Autoriser entourés.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Threat actors misusing Quick Assist in social engineering attacks leading to ransomware
    note: Bombardement d’e-mails, puis un appel ou un message Teams d’un faux service informatique ; Assistance rapide ; rançongiciel Black Basta.
  - publisher: Microsoft Security Blog
    title: "Help on the line: How a Microsoft Teams support call led to compromise"
    note: Deux employés ont refusé ; un troisième a accordé l’accès via Assistance rapide et saisi ses identifiants dans un faux formulaire.
  - publisher: Microsoft Security Blog
    title: "Impersonating IT support: how threat actors turn a remote session into enterprise-wide access"
  - publisher: Microsoft Threat Intelligence et Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Tentatives d’appels Teams malveillants, de juillet à septembre 2026.
  - publisher: Microsoft Learn
    title: Use Quick Assist to help users
    note: La date indiquée est celle de la dernière mise à jour. Décrit le code de sécurité et les demandes « Autoriser ».
---

## Ce que disent les rapports

Microsoft a indiqué en mai 2024 qu’un groupe qu’il suit sous le nom de Storm-1811 commençait par inonder les boîtes de réception en inscrivant les adresses à un grand nombre de newsletters et de services. Ensuite, quelqu’un appelait en se faisant passer pour le support informatique et proposait de régler le problème. À partir de fin mai 2024, le contact passait aussi par Microsoft Teams, depuis des organisations créées par les attaquants avec des noms d’affichage comme « Help Desk », « Help Desk IT », « Help Desk Support » et « IT Support ». La victime appuyait sur Ctrl + Windows + Q pour lancer Assistance rapide, saisissait le code de sécurité de l’appelant, autorisait le partage d’écran, puis approuvait la demande de contrôle de l’appelant. Ont suivi notamment des outils d’accès à distance et, dans plusieurs cas, le rançongiciel Black Basta.

Les articles publiés par Microsoft en 2026 montrent que ce schéma continue. Dans une intervention qui a commencé en novembre 2025, de faux appels de l’informatique sur Teams ont échoué deux fois avant qu’un troisième employé accorde l’accès et tape ses identifiants dans un faux formulaire. Un article de septembre 2026 décrit des chats et des appels Teams externes avec des prétextes comme « Mise à jour du filtre antispam », où les personnes sont passées outre les étiquettes d’organisation externe et l’invite Accepter/Bloquer avant d’ouvrir Assistance rapide.

## Est-ce fréquent ?

- Le rapport de Microsoft sur les menaces par e-mail du troisième trimestre 2026 a recensé environ **141 000 tentatives d’appels Teams malveillants** entre juillet et septembre 2026, détectées dans la télémétrie propre à Microsoft.
- L’édition du deuxième trimestre 2026 (publiée le 23 juillet 2026) indiquait que le nombre hebdomadaire de tentatives de phishing vocal sur Teams avait atteint près de dix fois son niveau de la mi-2025.

## Pour les équipes informatiques

Microsoft recommande de limiter les organisations externes qui peuvent contacter le personnel sur Teams, de bloquer les locataires d’essai, de supprimer Assistance rapide là où l’outil n’est pas nécessaire (ou de le remplacer par un outil géré comme Aide à distance), et de donner au support informatique un moyen de s’identifier que le personnel peut vérifier. Microsoft précise aussi qu’il ne prend jamais contact de sa propre initiative pour demander l’accès à votre appareil.
