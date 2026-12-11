---
translated_from: 2026-12-11
title: L’appel commercial qui exige d’abord une mise à jour
summary: Un acheteur potentiel envoie un nouveau lien de réunion quelques minutes avant l’appel. La page indique que votre application Zoom doit être mise à jour avant que vous puissiez rejoindre la réunion.

situation: |
  Il est 10 h 58. Un client potentiel vous attend sur Zoom. Vous avez travaillé des semaines pour obtenir un appel avec cet acheteur. Deux minutes avant le début, il vous envoie un lien de remplacement, parce que le sien « ne fonctionne pas ». La page indique que votre application Zoom est obsolète et propose une mise à jour, avec un compte à rebours avant la réunion.

convincing:
  - La demande arrive au cours d’une vraie conversation avec un acheteur que vous voulez impressionner, au moment où vous êtes le moins enclin à vous arrêter.
  - La fenêtre de mise à jour peut faire partie de la page web, avec une imitation de fenêtre de navigateur.
  - Dans l’un des cas décrits par les autorités suisses, le fichier téléchargé portait une signature numérique valide.
  - Des variantes prétendent que votre son ne fonctionne pas et proposent un « correctif », parfois pendant un appel avec une vidéo préenregistrée d’une personne que vous connaissez.

request: Télécharger et exécuter une « mise à jour » depuis la page de la réunion avant de la rejoindre.

impact: |
  Le téléchargement installe un logiciel d’accès à distance ou un logiciel malveillant au lieu d’une mise à jour. Les attaquants peuvent alors voir votre écran, récupérer les mots de passe enregistrés et les données clients, et utiliser votre ordinateur portable pour atteindre le réseau de l’entreprise. Dans un cas étudié par Arctic Wolf, toute la séquence a pris moins de cinq minutes et l’attaquant a gardé l’accès pendant 66 jours.

do_now: Fermez la page, ouvrez Zoom vous-même et demandez au client l’ID de la réunion.
carry_on: Si vous avez besoin d’une mise à jour, passez par le portail logiciel de votre entreprise ou contactez le service informatique. Le client peut attendre deux minutes.
if_you_acted: Prévenez immédiatement le service informatique que vous avez lancé une mise à jour depuis une page de réunion, en indiquant l’heure et l’ordinateur portable utilisé. Laissez l’ordinateur allumé et suivez ses instructions.

tour:
  when: Mardi, 10 h 58
  who: Ventes
  question: L’acheteur attend. Que faites-vous ?
  choices:
    - text: Cliquer sur Mettre à jour. Ça ne prend qu’un instant, et c’est pour Zoom.
      why: La mise à jour vient de la page, pas de Zoom. Les mises à jour arrivent par l’application elle-même ou par le portail logiciel de votre entreprise, jamais par un lien de réunion.
    - text: Rejoindre plutôt depuis votre téléphone et y installer la mise à jour.
      why: C’est mieux que votre ordinateur portable, mais c’est toujours un programme d’installation inconnu, et votre téléphone contient vos e-mails et votre application d’authentification. Rejoignez la réunion depuis une application que vous avez déjà.
    - text: Fermer la page, ouvrir Zoom vous-même et demander l’ID de la réunion.
      why: L’appel a bien lieu, deux minutes plus tard. Un vrai acheteur ne s’en formalisera pas, et un attaquant n’a plus rien sur quoi s’appuyer.

handout_card:
  title: Une réunion exige une mise à jour
  who: Ventes, direction, toute réunion avec l’extérieur
  cue: une page de réunion disant que votre appli est obsolète
  request: Mettez à jour pour rejoindre l’appel.
  response: Fermez-la. Entrez l’ID de réunion dans l’appli installée.

illustration:
  caption: D’après des cas signalés par l’Office fédéral de la cybersécurité suisse (juin 2026) et par Arctic Wolf (avril 2026), transposés dans un contexte commercial. Les noms et les adresses sont inventés.
  panels:
    - alt: Un e-mail de « Jordan Reyes, responsable des achats, Northwind Logistics » qui indique que son lien Zoom ne fonctionne pas, avec un lien de remplacement pour l’appel de 11 h.
      legend:
        - Un lien de remplacement, envoyé quelques minutes avant l’appel.
    - alt: Une page de navigateur affichant « Lancement de la réunion » et une fenêtre intitulée « Mise à jour requise » qui indique « Votre client Zoom est obsolète », avec un compte à rebours et un bouton Mettre à jour.
      legend:
        - La fenêtre de mise à jour fait partie de la page web. Zoom n’y est pour rien.
        - Un compte à rebours pour vous empêcher de réfléchir.

clip:
  steps:
    - caption: 10 h 58. Un acheteur relancé depuis des semaines envoie un autre lien pour l’appel de 11 h.
      visual: Un e-mail avec un nouveau lien de réunion.
    - caption: Le lien ouvre une page que vous n’avez jamais vue.
      visual: Le lien est entouré en rouge.
    - caption: La page dit que votre Zoom est obsolète.
      visual: Une page de réunion avec une fenêtre « Mise à jour requise ».
    - caption: La mise à jour et le compte à rebours font partie de la page. Zoom n’y est pour rien.
      visual: La fenêtre de mise à jour et le compte à rebours sont entourés.
    - caption: C’est un outil d’accès à distance ou un malware, parfois avec une signature valide.
      visual: La fenêtre de mise à jour reste entourée.

sources:
  - publisher: Office fédéral de la cybersécurité (OFCS)
    title: "Week 26: When updates become traps – Malware spreads through fake Zoom invitations"
    note: Deux cas. Une personne qui proposait un bien immobilier a été contactée par un prétendu intéressé qui a envoyé un lien de remplacement ; dans l’autre cas, une invitation est arrivée dans une boîte de réception professionnelle. Les deux menaient à une fausse mise à jour, dont l’une avec une signature valide.
  - publisher: Arctic Wolf
    title: BlueNoroff Uses ClickFix, Fileless PowerShell, and AI-Generated Fake Zoom Meetings to Target Web3 Sector
    note: L’invitation de calendrier d’un contact professionnel, un lien Zoom contrefait, un son qui ne marche pas et une invite « Mettre à jour maintenant » quelques secondes après l’arrivée dans la réunion.
  - publisher: US Department of Justice
    title: Justice Department Announces Actions to Disrupt North Korea's Massive Theft of Cryptocurrency
    note: Le stratagème « FaceStealer ». Des invitations venant de comptes piratés de personnes que la cible connaît, une vidéo préenregistrée et un « correctif » pour des problèmes de son.
---

## Comment nous avons construit ce scénario

En Suisse, l’Office fédéral de la cybersécurité (OFCS, anciennement NCSC) a décrit deux cas dans sa revue hebdomadaire du 30 juin 2026. Dans le premier, une personne qui proposait un bien immobilier a été contactée par un prétendu intéressé, qui a suggéré un appel Zoom, puis envoyé un lien de remplacement lorsque le lien d’origine « ne fonctionnait pas ». Ce lien ouvrait une copie du site de Zoom, où une fenêtre pop-up « réclamait une mise à jour urgente ». Cette fenêtre était une fausse fenêtre de navigateur intégrée à la page, avec une imitation de barre d’adresse. Dans le second cas, une invitation à une réunion est arrivée dans une boîte de réception professionnelle, et le fichier de « mise à jour » portait une signature numérique valide. L’OFCS conseille de rejoindre les réunions depuis l’application que vous avez déjà, et de n’obtenir les mises à jour que par l’application installée ou le site officiel.

Nous avons transposé le premier cas dans un contexte commercial, car la décision de l’employé est la même : un contact à qui vous voulez faire plaisir, un lien de dernière minute et une demande d’installer quelque chose.

## Cas similaires

- **Arctic Wolf (avril 2026) :** une entreprise nord-américaine a reçu une invitation de calendrier d’une personne se faisant passer pour le responsable juridique d’un cabinet de conseil. Le lien de la réunion avait été remplacé par un domaine imitant celui de Zoom. Le son « ne marchait pas » et, huit secondes après l’arrivée dans la réunion, une fenêtre « SDK Zoom obsolète » proposait *Mettre à jour maintenant*. La séquence s’est déroulée en moins de cinq minutes et l’attaquant a gardé l’accès pendant 66 jours. En analysant l’hébergement de l’attaquant, Arctic Wolf a trouvé plus de 80 domaines imitant Zoom et Teams, enregistrés entre fin 2025 et mars 2026.
- **Département de la Justice des États-Unis et FBI (novembre 2026) :** dans le stratagème « FaceStealer », les invitations venaient de comptes piratés de personnes que la cible connaissait, une vidéo préenregistrée était diffusée pendant l’appel, puis on disait à la cible qu’on ne l’entendait pas et on lui proposait un « correctif » qui installait un logiciel malveillant. Le FBI a estimé le vol à plus de 400 millions de dollars américains sur 18 mois, principalement au détriment de cibles liées aux cryptomonnaies et au Web3.

## Pourquoi ce conseil fonctionne

Rejoindre la réunion depuis l’application que vous avez déjà écarte complètement la page de l’attaquant. Les mises à jour viennent de l’application ou du portail logiciel de votre entreprise, donc une page de réunion n’a jamais à en proposer. Le délai de deux minutes est réel mais court, et un vrai acheteur attendra.
