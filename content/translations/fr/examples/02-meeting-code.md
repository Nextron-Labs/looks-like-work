---
translated_from: 2026-12-11
title: Le code de réunion qui vous connecte
summary: Une invitation Teams vous donne un code à saisir sur une vraie page Microsoft. La page est authentique, et le code connecte l’expéditeur à votre place.

situation: |
  Lundi, 9 h 40. Un expert reconnu avec qui vous échangez sur WhatsApp vous envoie une invitation Teams pour préparer une table ronde. Pour rejoindre la réunion, indique-t-elle, il faut aller sur microsoft.com/devicelogin et saisir le code de réunion. La page est bien celle de Microsoft. Une fois le code saisi, elle vous demande si vous essayez de vous connecter à une application sur un autre appareil. Vous vouliez seulement rejoindre une réunion.

convincing:
  - La page est celle de Microsoft, sur microsoft.com, donc toutes les vérifications d’adresse sont concluantes.
  - Vous ne tapez jamais de mot de passe. On a l’impression de rejoindre un appel, pas de se connecter.
  - L’expéditeur a peut-être passé des jours à gagner votre confiance, en se faisant passer pour une personnalité de votre domaine.
  - Les kits de phishing récents ne créent le code qu’au moment où vous cliquez, si bien qu’il est encore valide quand vous l’utilisez.

request: Saisir un code reçu sur la page Microsoft de connexion d’appareil, puis confirmer la connexion.

impact: |
  Le code relie votre compte à une connexion lancée par l’attaquant. Celui-ci reçoit des jetons qui continuent de fonctionner après la fermeture de la page, sans votre mot de passe et sans nouvelle demande MFA. Microsoft a vu des attaquants s’en servir pour chercher dans les boîtes aux lettres des mots comme « password » et « admin », copier des e-mails et envoyer le même leurre aux collègues de la victime depuis son compte.

do_now: Annulez. Ouvrez Teams vous-même. Ne saisissez un code d’appareil que pour une configuration que vous avez lancée vous-même.
carry_on: Si la réunion est réelle, demandez à l’organisateur un lien Teams normal, ou appelez-le à un numéro que vous avez déjà. Signalez l’invitation.
if_you_acted: Prévenez tout de suite le service informatique que vous avez saisi un code d’appareil reçu dans une invitation, et dites quand. Il doit révoquer vos sessions ; changer votre mot de passe n’y mettra pas fin.

tour:
  when: Lundi, 9 h 40
  who: Tout le monde
  question: La vraie page Microsoft vous demande de confirmer. Que faites-vous ?
  choices:
    - text: Continuer. L’adresse est microsoft.com, donc c’est sûr.
      why: La page est authentique, et c’est justement le piège. Continuer connecte la session de l’attaquant à votre place, sans qu’aucun mot de passe soit nécessaire.
    - text: Continuer, mais changer de mot de passe juste après.
      why: L’attaquant reçoit des jetons, pas votre mot de passe. Un changement de mot de passe ne l’arrêtera pas ; le service informatique doit révoquer les sessions. Mieux vaut ne pas continuer du tout.
    - text: Annuler, puis rejoindre depuis l’appli Teams ou demander un lien normal à l’organisateur.
      why: Rejoindre une réunion ne demande jamais de code d’appareil. Annuler ne coûte rien, et un vrai organisateur peut envoyer un lien classique.

illustration:
  caption: D’après le phishing par code d’appareil décrit par Microsoft en février 2025, avril 2026 et septembre 2026. Les noms et le code sont inventés.
  panels:
    - alt: Une invitation par e-mail de « Prof. Elena Marsh » pour un appel Teams, avec le code de réunion KX7P-4QWD et l’instruction de le saisir sur microsoft.com/devicelogin.
      legend:
        - Le « code de réunion » est un code de connexion pour un appareil.
        - Une personnalité de votre domaine, qui a d’abord gagné votre confiance par messagerie.
    - alt: La page de connexion d’appareil sur microsoft.com/devicelogin, avec le code saisi, qui demande « Vous connectez-vous à une appli sur un autre appareil ? », avec les boutons Annuler et Continuer.
      legend:
        - La vraie adresse de Microsoft, donc les vérifications d’adresse passent.
        - La page parle de connecter une application ou un appareil, pas de rejoindre une réunion.

clip:
  steps:
    - caption: Un contact avec qui vous discutez envoie une invitation Teams avec un code de réunion.
      visual: Un e-mail d’invitation avec le code KX7P-4QWD.
    - caption: Le *code de réunion* est un code d’appareil que l’expéditeur vient de créer.
      visual: Le code est entouré en rouge.
    - caption: "Vraie page Microsoft : l’adresse passe tous les contrôles."
      visual: La page microsoft.com/devicelogin, avec la barre d’adresse entourée.
    - caption: Elle demande si vous connectez une appli sur un autre appareil. Vous vouliez juste un appel.
      visual: La question de confirmation est entourée.
    - caption: "Continuez : l’expéditeur est connecté à votre place, sans mot de passe."
      visual: Les deux écrans côte à côte.

sources:
  - publisher: Microsoft Threat Intelligence
    title: Storm-2372 conducts device code phishing campaign
    note: Fausses invitations à des réunions Teams contenant des codes d’appareil, après une relation de confiance établie sur WhatsApp, Signal ou Teams. Campagne active depuis août 2024.
  - publisher: Microsoft Defender Security Research Team
    title: Inside an AI-enabled device code phishing campaign
    note: Leurres de facture, d’appel d’offres, de document partagé et de message vocal ; codes générés au moment du clic parce qu’ils ne sont valides que 15 minutes.
  - publisher: Microsoft Threat Intelligence
    title: "Unmasking EvilTokens: Getting to the root of device code phishing"
    note: Un kit de phishing en tant que service apparu en février 2026.
---

## Ce que disent les rapports

Microsoft a décrit ce schéma pour la première fois en février 2025. L’acteur qu’il suit sous le nom de Storm-2372 contactait des personnes via WhatsApp, Signal ou Microsoft Teams, « en se faisant faussement passer pour une personnalité en lien avec la cible », puis envoyait ce qui ressemblait à une invitation à une réunion Teams. L’ID de réunion était un code d’appareil que l’attaquant venait de générer. Les victimes le saisissaient sur la vraie page Microsoft de connexion d’appareil, ce qui remettait à l’attaquant des jetons d’accès et d’actualisation. Cette activité durait depuis août 2024 et visait des organismes publics, des ONG, des services informatiques, la défense, les télécommunications, la santé, l’enseignement supérieur et l’énergie, en Europe, en Amérique du Nord, en Afrique et au Moyen-Orient.

En avril 2026, Microsoft a décrit une campagne plus large qui reprenait le même procédé avec des leurres professionnels ordinaires : factures, appels d’offres, documents partagés, demandes de signature électronique, messages vocaux et expiration de mot de passe. Une fausse page affichait un bouton « Vérifier l’identité » qui créait un nouveau code et ouvrait la vraie page Microsoft. Comme un code d’appareil n’est valide que 15 minutes, le générer au moment du clic permettait de l’utiliser à temps. Les actions qui ont suivi visaient surtout le personnel de la finance, de la direction et de l’administration.

## Est-ce fréquent ?

En septembre 2026, Microsoft a attribué cette activité à un kit de phishing en tant que service appelé EvilTokens, et a indiqué que les campagnes qu’il avait « facilitées » avaient compromis **plus de 12 000 boîtes de réception dans plus de 10 000 organisations à travers le monde**. Microsoft n’a précisé ni la période ni la méthode de comptage : prenez ce chiffre comme un ordre de grandeur plutôt que comme un taux.

## Pour les équipes informatiques

Microsoft recommande de bloquer le flux de code d’appareil partout où c’est possible, d’utiliser les contrôles de flux d’authentification de l’accès conditionnel et de révoquer les jetons d’actualisation des utilisateurs concernés. Microsoft considère ce flux comme à haut risque, car il peut faire partie d’une attaque de phishing. La plupart des employés n’en ont jamais besoin ; les rares qui l’utilisent (par exemple pour des appareils de salle de réunion ou des outils en ligne de commande) peuvent faire l’objet d’une exception.

## Pourquoi ce conseil fonctionne

Le conseil habituel, « vérifiez l’adresse », ne sert à rien ici, car l’adresse est authentique. La question à se poser est celle que ce guide répète : *est-ce moi qui ai lancé cette connexion ?* Rejoindre une réunion ne demande jamais de code d’appareil.
