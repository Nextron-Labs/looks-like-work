---
translated_from: 2026-12-11
title: Le fichier partagé qui vous demande de vous connecter
summary: Un partenaire que vous connaissez partage un document. La notification est authentique, mais en l’ouvrant, vous arrivez sur une deuxième page de connexion.

situation: |
  Lundi, 8 h 52. Dana, votre contact chez un cabinet de conseil partenaire avec qui vous travaillez depuis des années, a partagé un fichier intitulé « Relevé de remises T4 2026 ». La notification vient de la vraie adresse de Dana. Vous cliquez sur **Ouvrir**, vous voyez un aperçu, puis une page vous demande de vous connecter à nouveau pour afficher le document.

convincing:
  - La notification est authentique. Elle vient du vrai compte d’un partenaire dont des attaquants ont pris le contrôle, si bien que le nom, la signature et l’historique sont tous cohérents.
  - Le nom du fichier est de saison. Microsoft a relevé des noms comme « Rapport d’audit 2024 » et « Formulaires liés à la déclaration fiscale ».
  - La page de connexion ressemble à celle que vous utilisez tous les jours, et elle peut transmettre votre approbation MFA directement à l’attaquant.

request: Saisir votre mot de passe professionnel et approuver la connexion, sur une page ouverte depuis un fichier partagé.

impact: |
  La page s’intercale entre vous et le vrai service. Elle transmet votre mot de passe et votre approbation MFA, et garde la session connectée pour l’attaquant. Celui-ci peut alors lire vos e-mails, ajouter des règles qui masquent les réponses et envoyer le même « fichier partagé » à toutes les personnes avec qui vous travaillez. Dans une campagne décrite par Microsoft en janvier 2026, les attaquants ont envoyé plus de 600 e-mails de phishing supplémentaires depuis une seule boîte aux lettres compromise, et ont répondu aux personnes qui demandaient si le message était authentique.

do_now: Ne vous connectez pas. Vérifiez auprès de Dana, dans une conversation séparée, que ce partage est bien le sien.
carry_on: Si le fichier est authentique, demandez à Dana de le partager avec votre compte d’entreprise, et ouvrez-le depuis votre propre OneDrive, SharePoint ou Teams. Signalez la notification dans tous les cas.
if_you_acted: Prévenez le service informatique que vous avez saisi votre mot de passe sur une page ouverte depuis un fichier partagé, et dites quand. Il doit déconnecter toutes vos sessions et rechercher de nouvelles règles de messagerie, car changer seulement le mot de passe ne met pas fin à une session volée.

tour:
  when: Lundi, 8 h 52
  who: Tout le monde
  question: Le document vous attend. Que faites-vous ?
  choices:
    - text: Se connecter. Le partage vient de la vraie adresse de Dana, donc c’est forcément sûr.
      why: Le compte de Dana est réel, mais ce n’est peut-être pas Dana qui l’utilise. Les attaquants prennent le contrôle de la boîte aux lettres d’un partenaire parce qu’on fait confiance à ses messages, et la page de connexion leur transmet directement votre mot de passe et votre approbation.
    - text: Vérifier que le cadenas et l’adresse semblent corrects, puis se connecter.
      why: Ça vaut le coup d’œil, mais ça ne règle pas la question. Ces pages utilisent des certificats valides et des adresses crédibles. La vraie question est de savoir si Dana a partagé le fichier, et il n’y a que Dana qui puisse y répondre.
    - text: Fermer la page et demander à Dana, par message ou appel, si c’est bien son envoi.
      why: Une conversation séparée est le seul canal que l’attaquant ne contrôle pas. Si le fichier est authentique, Dana pourra le partager correctement en une minute.

handout_card:
  title: Un fichier partagé demande une connexion
  who: Tout le monde
  cue: un partage venant d’un contact connu, puis une page de connexion
  request: Connectez-vous pour voir le document.
  response: Ne vous connectez pas. Appelez l’expéditeur ou écrivez-lui à part.

illustration:
  caption: D’après les campagnes de partage de fichiers décrites par Microsoft en octobre 2024 et en janvier 2026. Les noms, les adresses et le fichier sont inventés.
  panels:
    - alt: Une fenêtre de messagerie affichant « Dana Weber a partagé un fichier avec vous », avec un PDF intitulé « Relevé de remises T4 2026 » et un bouton Ouvrir.
      legend:
        - Le compte d’un vrai contact. La notification est authentique, mais c’est l’attaquant qui utilise le compte.
        - Ouvrir mène à un aperçu, puis à une autre page.
    - alt: Une page de navigateur sur alderfinch-docs.example, intitulée « Document sécurisé. Connectez-vous », qui demande l’adresse e-mail et le mot de passe.
      legend:
        - Une deuxième connexion, alors que vous avez déjà ouvert le partage.
        - Ce n’est pas l’adresse de connexion habituelle de votre entreprise.

clip:
  steps:
    - caption: Lundi matin. Un partenaire connu partage un fichier.
      visual: Une notification par e-mail indiquant que Dana Weber a partagé « Relevé de remises T4 2026 ».
    - caption: La notification est authentique. Elle vient du vrai compte de Dana, piraté par des attaquants.
      visual: La ligne de l’expéditeur est entourée en rouge.
    - caption: "Ouvrez-le : une page vous demande de *vous reconnecter* pour le voir."
      visual: Une page de connexion intitulée « Document sécurisé. Connectez-vous ».
    - caption: "Mot de passe, approbation : tout ce que vous saisissez ici va à l’attaquant."
      visual: Le formulaire de connexion et la barre d’adresse sont entourés.
    - caption: Il n’y a que Dana pour le confirmer. Demandez par un chat ou un appel séparé.
      visual: Les deux écrans côte à côte.

sources:
  - publisher: Microsoft Threat Intelligence
    title: File hosting services misused for identity phishing
    note: Des comptes compromis chez des fournisseurs de confiance partagent des fichiers via OneDrive, SharePoint et Dropbox ; le fichier mène à une page de connexion AiTM (adversary-in-the-middle).
  - publisher: Microsoft Defender Security Research Team
    title: Resurgence of a multi-stage AiTM phishing and BEC campaign abusing SharePoint
    note: Campagne visant le secteur de l’énergie ; plus de 600 e-mails envoyés ensuite depuis une seule boîte aux lettres ; il a fallu révoquer les sessions, pas seulement réinitialiser les mots de passe.
  - publisher: Microsoft Threat Intelligence et Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
    note: Chiffres sur la fréquence des menaces, de juillet à septembre 2026.
---

## Ce que disent les rapports

Microsoft a indiqué en octobre 2024 que, depuis la mi-avril 2024, des attaquants utilisaient de plus en plus des **comptes compromis chez des fournisseurs de confiance** pour partager des fichiers via OneDrive, SharePoint et Dropbox. Comme le partage vient d’un vrai compte, l’e-mail de notification est celui du service lui-même. Pour SharePoint et OneDrive, il affiche l’adresse de l’utilisateur chez le fournisseur. Certains destinataires devaient d’abord saisir leur adresse e-mail et un code à usage unique avant qu’un aperçu en lecture seule s’ouvre, avec un lien vers une page AiTM (adversary-in-the-middle). Microsoft a qualifié ces campagnes de « génériques et opportunistes ».

En janvier 2026, Microsoft a décrit une campagne similaire visant des organisations du secteur de l’énergie, avec un partage SharePoint sur le thème d’une proposition commerciale ou d’un accord de confidentialité. Après avoir volé une session, les attaquants ont créé une règle de boîte de réception qui supprimait le courrier entrant, ont envoyé plus de 600 e-mails de phishing supplémentaires aux contacts de la victime, et ont répondu aux destinataires qui s’interrogeaient sur le message. Microsoft a souligné qu’une simple réinitialisation du mot de passe ne suffisait pas : il fallait révoquer les sessions et supprimer les modifications MFA faites par l’attaquant.

## Est-ce fréquent ?

Le rapport de Microsoft sur les menaces par e-mail du troisième trimestre 2026 (publié le 5 novembre 2026) a recensé environ **7,3 milliards de menaces de phishing par e-mail** détectées de juillet à septembre 2026. Parmi les attaques qui contenaient une charge utile, environ **94 à 96 % menaient à un site de phishing ou à une fausse page de connexion** plutôt qu’à un logiciel malveillant. Il s’agit de détections dans la télémétrie propre à Microsoft ; le rapport précise que ces chiffres n’indiquent pas si les messages ont été ouverts ni si des comptes ont été compromis. DocuSign était le service professionnel le plus usurpé en septembre 2026, avec 29 % des messages à expéditeur falsifié ce mois-là. C’est un rappel que les demandes de signature électronique fonctionnent comme les partages de fichiers.

## Variantes qui demandent la même décision

- Une demande de signature électronique, un message vocal, un portail de « message sécurisé » ou un document RH, au lieu d’un partage de fichier.
- Un QR code dans un PDF, qui mène au même type de page de connexion. Microsoft a constaté que les PDF portaient 78 % des attaques par QR code en juillet et août 2026, et 61 % en septembre.
- Un partage venant d’un collègue de votre propre entreprise dont le compte a été piraté.

## Pourquoi ce conseil fonctionne

Vérifier l’adresse et le cadenas aide parfois, mais les attaquants utilisent des certificats valides et, dans certaines campagnes, de véritables services d’hébergement. Confirmer auprès de l’expéditeur, par un canal que vous choisissez, répond à la question qui compte : l’a-t-il vraiment partagé ? Si oui, il peut le partager avec votre compte d’entreprise, et vous n’aurez jamais besoin d’une deuxième connexion.
