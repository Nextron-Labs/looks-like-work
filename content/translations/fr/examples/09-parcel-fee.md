---
translated_from: 2026-12-11
title: Le colis qui réclame de petits frais
summary: Alors que vous attendez des livraisons, un SMS indique qu’un colis est bloqué tant que vous n’avez pas payé de petits frais. Une variante laisse un QR code à scanner.

situation: |
  Nous sommes vendredi, il est 17 h 45. Vous avez commandé des cadeaux, et quelque chose pour la fête du bureau. Un SMS indique qu’un colis n’a pas pu être livré parce que des frais de nouvelle livraison de 1,99 € n’ont pas été payés, et que sans paiement sous 24 heures, il sera renvoyé. Quelques jours plus tard, un avis de passage déposé devant votre porte vous demande de scanner un QR code pour choisir un nouveau créneau de livraison.

convincing:
  - En décembre, presque tout le monde attend un colis.
  - Le montant est si faible que vérifier ne semble pas en valoir la peine.
  - "Il arrive sur votre téléphone : les adresses y sont difficiles à examiner, et vous êtes souvent en déplacement."
  - Un QR code masque complètement l’adresse tant que vous ne l’avez pas scanné.

request: Payer de petits frais, ou scanner un code, puis saisir les données de votre carte bancaire ou un mot de passe sur la page qui s’ouvre.

impact: |
  Les frais servent à récupérer votre numéro de carte, votre adresse et parfois le code de confirmation de votre banque. Les fausses pages de livraison peuvent aussi demander des mots de passe de messagerie ou professionnels, et sur un téléphone professionnel, un mot de passe volé peut donner accès aux e-mails de l’entreprise.

do_now: Vérifiez la commande d’origine ou ouvrez vous-même l’application du transporteur.
carry_on: Le numéro de suivi indiqué dans la confirmation de commande de la boutique affiche le vrai statut. Signalez le SMS comme indésirable sur votre téléphone, et n’y répondez pas.
if_you_acted: Appelez la banque qui a émis votre carte pour la faire bloquer. Si vous avez saisi un mot de passe, changez-le, et prévenez l’informatique s’il s’agissait d’un compte ou d’un téléphone professionnel.

tour:
  when: Vendredi, 17 h 45
  who: Tout le monde, sur votre téléphone
  question: Ce n’est que 1,99 €. Que faites-vous ?
  choices:
    - text: Payer. C’est moins cher qu’un café, et les cadeaux comptent.
      why: Les frais sont l’appât, les données de votre carte sont la prise. La page récupère votre numéro de carte et peut demander le code de confirmation de votre banque.
    - text: Répondre STOP pour qu’on vous laisse tranquille.
      why: Répondre indique à l’expéditeur que votre numéro est actif. Signalez plutôt le SMS comme indésirable, et vérifiez vous-même votre commande.
    - text: Vérifier vous-même sur la page de commande ou l’appli du transporteur.
      why: Si un colis est vraiment bloqué, vous le verrez là. Cela prend trente secondes et ne coûte rien.

illustration:
  caption: D’après les mises en garde de la Federal Trade Commission (FTC) des États-Unis sur les SMS de livraison et les QR codes. L’expéditeur, l’adresse et le QR code sont inventés, et le QR code ne fonctionne pas.
  panels:
    - alt: Un SMS d’un numéro inconnu indiquant qu’un colis n’a pas pu être livré, que des frais de nouvelle livraison de 1,99 € sont impayés et qu’ils doivent être réglés sous 24 heures via un lien.
      legend:
        - Des frais minimes, trop faibles pour qu’on prenne la peine de vérifier.
        - Une échéance pour vous dissuader de vérifier quoi que ce soit.
    - alt: Un avis de passage « Nous sommes passés » avec un QR code marqué EXEMPLE et le texte « Scannez pour choisir un nouveau créneau ».
      legend:
        - Un QR code masque l’adresse tant que vous ne l’avez pas scanné. Celui-ci est un exemple qui ne fonctionne pas.

clip:
  steps:
    - caption: "Décembre. Vous attendez des colis. Un SMS : l’un d’eux est bloqué."
      visual: Un SMS au sujet d’un colis non livré.
    - caption: "Les frais sont minimes. C’est voulu : vérifier ne semble pas utile."
      visual: Les frais de 1,99 € sont encadrés.
    - caption: Un délai met la pression. La page ouverte demande vos données de carte.
      visual: Le délai de 24 heures est encadré.
    - caption: Une variante laisse un avis avec un QR code. L’adresse reste cachée jusqu’au scan.
      visual: Un avis de passage avec un QR code marqué EXEMPLE.
    - caption: Dans les deux cas, vérifiez vous-même la commande ou l’appli du transporteur.
      visual: Le SMS et l’avis de passage côte à côte.

sources:
  - publisher: US Federal Trade Commission
    title: Think that text message is from USPS? It could be a scam
  - publisher: US Federal Trade Commission
    title: "Data Spotlight: Top text scams of 2024"
  - publisher: US Federal Trade Commission
    title: Scammers hide harmful links in QR codes to steal your information
  - publisher: US Federal Trade Commission
    title: "Scam alert: QR code on an unexpected package"
  - publisher: Anti-Phishing Working Group (APWG)
    title: Phishing Activity Trends Report, 3rd Quarter 2026
---

## Ce que disent les rapports

La FTC décrit des SMS qui se font passer pour un service postal ou un transporteur et évoquent une livraison manquée ou des frais d’affranchissement impayés, en vous demandant de cliquer et de payer. En payant, vous donnez à l’escroc l’argent, votre numéro de carte et votre adresse. La FTC conseille de vérifier les informations de livraison de façon indépendante, auprès du commerçant ou du transporteur, et de signaler le SMS comme indésirable.

Les QR codes font la même chose tout en masquant l’adresse. La FTC a mis en garde contre les QR codes envoyés par SMS ou par e-mail au sujet d’une livraison ratée (« scannez pour reprogrammer »), et, en janvier 2025, contre des colis cadeaux inattendus accompagnés d’un mot invitant le destinataire à scanner un code pour savoir qui l’a envoyé. La page qui s’ouvre récupère des numéros de carte et des mots de passe, ou installe un logiciel malveillant sur le téléphone.

## Est-ce fréquent ?

- **FTC Data Spotlight (avril 2025) :** les faux problèmes de livraison de colis étaient l’arnaque par SMS la plus signalée en 2024. Ce classement repose sur un codage manuel, par le personnel de la FTC, d’un échantillon aléatoire de 1 000 signalements de fraude par SMS de cette année-là. Les pertes déclarées liées aux arnaques par SMS en 2024 s’élevaient à 470 millions de dollars, d’après les signalements reçus dans la base de données Consumer Sentinel de la FTC.
- **APWG, T3 2026 (publié le 7 décembre 2026) :** 1 241 471 sites de phishing uniques ont été comptés de juillet à septembre 2026. Dans les données d’un contributeur (Crane Authentication), la logistique et l’expédition étaient le deuxième secteur le plus ciblé, avec 26,3 %, derrière le logiciel en tant que service (SaaS) et le webmail, avec 34,4 %. L’APWG attribue la part de la logistique principalement aux faux SMS de livraison.
- **Microsoft, T3 2026 :** environ 12,1 millions d’attaques de phishing par QR code ont été détectées dans des e-mails de juillet à septembre 2026, soit 67 % de moins qu’au deuxième trimestre. La plupart arrivaient dans des pièces jointes PDF.

## Pourquoi cet exemple figure dans un guide pour le travail

Beaucoup de gens lisent leurs SMS sur le téléphone qu’ils utilisent aussi pour leurs e-mails professionnels et pour approuver des connexions. Une arnaque à la livraison qui demande « votre e-mail pour confirmer » peut récupérer un mot de passe professionnel, et une arnaque qui installe un logiciel malveillant peut atteindre tout ce à quoi le téléphone a accès.
