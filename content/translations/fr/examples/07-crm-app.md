---
translated_from: 2026-12-11
title: L’appel de l’informatique qui vous fait connecter une application
summary: Un appelant de « l’informatique » vous guide vers une vraie page Salesforce pour y saisir un code et cliquer sur Autoriser. Vous venez de donner à son application l’accès aux données de l’entreprise.

situation: |
  Jeudi, 15 h 30. Quelqu’un du « Support IT » appelle au sujet d’un problème de synchronisation avec Salesforce. La personne est aimable et connaît votre nom et votre équipe. Elle vous demande d’ouvrir la page Salesforce pour connecter une application, d’y saisir le code à huit chiffres qu’elle vous lit, puis de cliquer sur **Autoriser**. La page est bien le vrai site Salesforce.

convincing:
  - Tout ce que vous touchez est authentique, de l’adresse Salesforce à la page et au bouton Autoriser.
  - Que l’informatique vous demande de régler un problème ensemble, c’est normal, et l’appelant connaît peut-être des noms et des outils internes.
  - L’application porte un nom anodin. Google en a vu une appelée « My Ticket Portal ».
  - Vous ne tapez jamais de mot de passe dans quoi que ce soit de suspect.

request: Saisir un code de connexion sur la page de Salesforce et autoriser une application à accéder à vos données.

impact: |
  L’application est un outil d’export de données modifié. Une fois approuvée, elle peut extraire les fiches clients de Salesforce avec vos accès, et les attaquants passent ensuite à d’autres systèmes. Quelques mois plus tard, l’entreprise reçoit une demande d’extorsion. Google a signalé ce schéma en 2025 et a indiqué qu’une de ses propres instances Salesforce avait été touchée.

do_now: Refusez la demande et vérifiez-la auprès de votre administrateur Salesforce par votre canal habituel.
carry_on: S’il y a vraiment un problème de synchronisation, votre administrateur ou le support informatique peut le régler de son côté. Signalez l’appel, avec le numéro et le nom utilisés par l’appelant.
if_you_acted: Indiquez maintenant au service informatique et à votre administrateur Salesforce quelle application vous avez approuvée, quand, et depuis quel compte. Ils peuvent révoquer l’application et vérifier ce qui a été exporté.

tour:
  when: Jeudi, 15 h 30
  who: Toute personne ayant accès à Salesforce
  question: L’appelant vous lit le code. Que faites-vous ?
  choices:
    - text: Saisir le code et cliquer sur Autoriser. C’est le vrai site Salesforce.
      why: Le site est réel, mais l’application est la leur. L’autoriser donne à leur outil votre accès aux données de l’entreprise, sans qu’il ait besoin de votre mot de passe.
    - text: Demander le nom et l’équipe de l’appelant, puis continuer.
      why: Les appelants arrivent préparés, avec des noms et des détails internes. Un nom ne rend pas la demande sûre. Vérifiez par un canal que vous choisissez.
    - text: Refuser, raccrocher et vérifier vous-même auprès de votre administrateur Salesforce.
      why: Connecter une application est une décision de votre administrateur, pas quelque chose à faire pendant un appel entrant. Il peut vous dire en une minute si c’est réel.

illustration:
  caption: D’après les rapports du Google Threat Intelligence Group sur le phishing vocal et le vol de données Salesforce (juin 2025). L’appelant, le numéro et le code sont inventés.
  panels:
    - alt: Un appel téléphonique de « Support IT » ; l’appelant dit corriger un problème de synchronisation Salesforce et vous demande d’ouvrir la page pour connecter une application et d’y saisir un code.
      legend:
        - Un appelant qui dit être de l’informatique.
        - On vous demande d’ouvrir la page pour connecter une application et d’y saisir son code.
    - alt: Une page Salesforce intitulée « Connecter une application » avec un code à huit chiffres saisi, puis « Autoriser l’accès ? My Ticket Portal pourra accéder à vos données et les gérer, et effectuer des requêtes à tout moment », avec les boutons Refuser et Autoriser.
      legend:
        - La vraie adresse de Salesforce.
        - Choisir « Autoriser » donne à leur application un accès durable à vos données.

clip:
  steps:
    - caption: Appel du « Support IT » pour une synchro Salesforce.
      visual: Un appel entrant de « Support IT ».
    - caption: Il faut ouvrir la page Salesforce et taper le code qu’on vous dicte.
      visual: La demande de l’appelant est entourée.
    - caption: La page est bien celle de Salesforce. Rien ne cloche.
      visual: La page Salesforce pour connecter une application, avec la barre d’adresse entourée.
    - caption: Le code et « Autoriser » lient *leur* appli à votre compte.
      visual: La section Autoriser l’accès est entourée.
    - caption: Leur outil peut exporter les données clients avec vos accès. L’extorsion suit souvent.
      visual: L’appel et la page côte à côte.

sources:
  - publisher: Google Threat Intelligence Group
    title: "The Cost of a Call: From Voice Phishing to Data Extortion"
    note: Un appelant qui se fait passer pour le support informatique guide l’employé jusqu’à l’approbation d’une application Data Loader modifiée ; vol de données, puis extorsion.
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Vérification des appelants par le support informatique, et paramètres Salesforce pour les administrateurs.
  - publisher: Salesforce
    title: Protect Your Salesforce Environment from Social Engineering Threats
---

## Ce que disent les rapports

Le Google Threat Intelligence Group (GTIG) a indiqué en juin 2025 qu’un groupe qu’il suit sous le nom d’UNC6040 appelait des employés en se faisant passer pour le support informatique. L’appelant guidait l’employé jusqu’à la page de configuration des applications connectées de Salesforce et lui faisait saisir un code de connexion. Cela approuvait une version modifiée du Data Loader de Salesforce, parfois nommée « My Ticket Portal ». Les appelants utilisaient aussi une page de phishing imitant le fournisseur de connexion de l’entreprise et demandaient des mots de passe et des codes MFA. Les cibles étaient souvent des employés de filiales anglophones de multinationales.

Les données ont été exportées peu après. Dans un cas, l’attaquant a récupéré environ 10 % des données avant d’être détecté. Des mois plus tard, un autre groupe, que le GTIG suit sous le nom d’UNC6240 et qui se présentait comme « ShinyHunters », a exigé un paiement en bitcoins sous 72 heures. Dans une mise à jour d’août 2025, le GTIG a indiqué qu’une des propres instances Salesforce de Google avait été touchée en juin 2025. Le GTIG a précisé qu’aucune vulnérabilité de Salesforce n’était en cause dans les cas qu’il a observés. Les attaquants comptaient entièrement sur l’approbation de l’employé.

À ne pas confondre avec : le vol de jetons OAuth de l’intégration Salesloft Drift en août 2025, qui a aussi touché des données Salesforce mais n’a nécessité aucune action d’un employé.

## Pour les administrateurs Salesforce

Parmi les recommandations de Mandiant : refuser par défaut les applications connectées grâce au contrôle d’accès aux API (API Access Control), retirer l’autorisation « API activée » des profils qui n’en ont pas besoin, restreindre qui peut gérer les applications connectées, et imposer des plages d’adresses IP de connexion pour chaque requête. Pour le support informatique, Mandiant recommande de vérifier l’identité des appelants, de rappeler au numéro enregistré dans le dossier et, pour les appels qui prétendent venir d’un fournisseur, de raccrocher et de contacter le gestionnaire de compte de ce fournisseur.

## Pourquoi ce conseil fonctionne

Connecter une nouvelle application à un système de l’entreprise est le travail d’un administrateur. Renvoyer la demande vers l’administrateur, par un canal que vous choisissez, sort l’appelant du processus.
