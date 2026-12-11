---
translated_from: 2026-12-11
title: Les nouvelles coordonnées bancaires du fournisseur
summary: "Un fournisseur que vous payez tous les mois répond dans un vrai fil d’e-mails sur une facture : sa banque a changé et il vous demande d’utiliser le nouvel IBAN. Il n’y a ni lien ni pièce jointe."

situation: |
  Nous sommes vendredi, il est 11 h 10, et la dernière campagne de paiement avant les fêtes se clôture à midi. Lena, d’un fournisseur d’emballages, répond dans le fil sur la facture 20481, celle que vous avez confirmée la semaine dernière. Les coordonnées bancaires du fournisseur ont changé : elle vous demande d’utiliser le nouvel IBAN pour ce paiement et tous les suivants, et de confirmer une fois le paiement programmé.

convincing:
  - C’est une réponse dans une vraie conversation, avec les bons noms, les bons numéros de facture et tout l’historique.
  - "Il n’y a rien à cliquer et aucune pièce jointe : les filtres et les réflexes qui cherchent des liens ne trouvent rien."
  - La boîte mail peut être celle du fournisseur, dont l’attaquant a pris le contrôle, ou une adresse presque identique, à une lettre près.
  - Avec la course de fin d’année et les absences pendant les fêtes, « merci de confirmer aujourd’hui » paraît raisonnable.

request: Modifier les coordonnées bancaires du fournisseur et payer la facture sur le nouveau compte.

impact: |
  L’argent part sur un compte contrôlé par les criminels et il est généralement transféré ailleurs très vite. La facture reste due au fournisseur. Pour 2025, l’Internet Crime Complaint Center du FBI a recensé 24 768 plaintes pour compromission de messagerie professionnelle (BEC), avec environ 3,05 milliards de dollars de pertes déclarées, juste derrière la fraude à l’investissement.

do_now: Suspendez le paiement. Appelez le fournisseur au numéro qui figure déjà dans la fiche fournisseur et suivez la procédure de modification des coordonnées bancaires.
carry_on: Si le changement est réel, le fournisseur le confirmera au téléphone et votre procédure mettra la fiche à jour. Un jour de retard, c’est normal. Un fournisseur qui s’oppose à un rappel, c’est en soi un signal d’alerte.
if_you_acted: Appelez immédiatement votre banque et demandez le rappel du paiement, puis prévenez le service financier et l’informatique. La rapidité compte, car les banques peuvent parfois geler l’argent qui n’a pas encore été transféré ailleurs.

tour:
  when: Vendredi, 11 h 10
  who: Service financier
  question: La campagne de paiement se clôture à midi. Que faites-vous ?
  choices:
    - text: Mettre à jour l’IBAN. C’est le vrai fil et l’adresse habituelle de Lena.
      why: C’est justement le vrai fil qui fait fonctionner l’arnaque. Les attaquants lisent la boîte mail, puis y répondent. L’argent partirait sur leur compte.
    - text: Répondre à Lena pour qu’elle confirme les nouvelles coordonnées.
      why: Si la boîte mail est compromise, c’est l’attaquant qui répond. Microsoft a observé des attaquants répondre à des personnes qui mettaient en doute leurs e-mails. Passez par un autre canal.
    - text: Suspendre le paiement et appeler le numéro de la fiche fournisseur.
      why: Ce numéro était enregistré avant l’arrivée de l’attaquant. Un court délai est le prix de la certitude, et votre procédure de modification des coordonnées bancaires existe précisément pour cela.

handout_card:
  title: Un fournisseur change d’IBAN
  who: Finance, paie, tous ceux qui valident des paiements
  cue: une réponse dans un vrai fil de facture, souvent sans lien ni pièce jointe
  request: Merci d’utiliser notre nouvel IBAN dès ce paiement.
  response: Suspendez le paiement. Appelez le n° de la fiche fournisseur.

illustration:
  caption: D’après les cas de compromission de messagerie professionnelle décrits par l’Office fédéral de la cybersécurité (OFCS) suisse et le FBI. Les noms, numéros de facture et coordonnées bancaires sont inventés ; les IBAN sont volontairement invalides.
  panels:
    - alt: Une réponse par e-mail de « Lena Hoffmann, Brightline Packaging » dans le fil « RE RE Facture 20481 », qui annonce un changement de coordonnées bancaires, donne un nouvel IBAN et demande une confirmation avant les fêtes.
      legend:
        - Une réponse dans un vrai fil en cours sur une facture.
        - De nouvelles coordonnées bancaires, sans lien ni pièce jointe.
        - Une échéance avant les fêtes.
    - alt: Une fiche fournisseur de Brightline Packaging, avec le compte bancaire et le numéro de téléphone enregistrés avant l’e-mail.
      legend:
        - Le numéro déjà enregistré. C’est celui-ci qu’il faut appeler.

clip:
  steps:
    - caption: Vendredi, dernière campagne de paiement avant les fêtes. Une réponse arrive dans un vrai fil.
      visual: La réponse d’un fournisseur par e-mail au sujet de la facture 20481.
    - caption: Même fournisseur, même facture, mêmes personnes. L’attaquant lit la conversation.
      visual: L’objet du fil est encadré.
    - caption: "La demande : un nouvel IBAN pour ce paiement et tous les suivants."
      visual: Le nouvel IBAN est encadré.
    - caption: Avec une échéance, changer vite semble aider.
      visual: La demande de confirmation avant les fêtes est encadrée.
    - caption: Suspendez le paiement. Appelez le numéro déjà dans la fiche fournisseur.
      visual: Une fiche fournisseur, avec le numéro de téléphone enregistré encadré.

sources:
  - publisher: Office fédéral de la cybersécurité (OFCS)
    title: Business E-Mail Compromise
    note: Page de conseils non datée. Décrit des factures renvoyées avec un IBAN modifié et des messages qui font référence à de véritables échanges d’e-mails, et recommande de vérifier « non pas en répondant à l’e-mail ».
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business Email Compromise: The $55 Billion Scam"
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: 2025 Internet Crime Report
    note: Porte sur les plaintes reçues au cours de l’année civile 2025.
  - publisher: FBI Internet Crime Complaint Center (IC3)
    title: "Business E-mail Compromise, E-mail Account Compromise: The 5 Billion Dollar Scam"
    note: Comprend le scénario du « fournisseur étranger », dans lequel une entreprise qui entretient une relation de longue date avec un fournisseur est invitée à virer des fonds vers un nouveau compte.
  - publisher: Microsoft Threat Intelligence et Microsoft Defender Security Research Team
    title: "Email threat landscape: Q3 2026 trends and insights"
---

## Ce que disent les rapports

L’Office fédéral de la cybersécurité (OFCS) suisse décrit le schéma sans détour : une fois qu’ils ont accès à une boîte mail professionnelle, les attaquants utilisent ce qu’ils y trouvent, y compris de vraies factures, pour écrire aux contacts du titulaire du compte. « Des factures déjà reçues sont renvoyées avec un numéro IBAN modifié », ou avec une note demandant d’utiliser un autre compte pour les paiements futurs. Les messages font souvent référence à de véritables échanges d’e-mails, ce qui les rend difficiles à repérer. L’OFCS recommande de vérifier les demandes de paiement inhabituelles par téléphone ou en personne, « non pas en répondant à l’e-mail qui contient la demande inhabituelle », et, si l’argent est déjà parti, de contacter immédiatement la banque, car il est peut-être encore possible de stopper la transaction.

Le FBI met en garde depuis des années contre les changements de coordonnées de paiement des fournisseurs. Son avis au public de 2017 décrit une entreprise ayant une « relation de longue date avec un fournisseur » à qui l’on demande de virer des fonds sur un compte frauduleux, et des criminels qui modifient la destination de tous les futurs paiements de factures. Son avis de 2024 recommande d’utiliser « des canaux secondaires et/ou l’authentification à deux facteurs pour vérifier les demandes de modification des informations de compte ».

## Est-ce fréquent ?

- **FBI IC3, 2025 Internet Crime Report** (publié en avril 2026, sur les plaintes reçues en 2025) : 24 768 plaintes pour compromission de messagerie professionnelle, avec 3 046 598 558 dollars de pertes déclarées, juste derrière la fraude à l’investissement. L’IC3 compte les plaintes qui lui sont adressées, surtout depuis les États-Unis : de nombreux cas survenus ailleurs et les cas non signalés n’y figurent pas. À titre de comparaison, 2024 comptait 21 442 plaintes et 2,77 milliards de dollars.
- **FBI IC3, Recovery Asset Team, 2025 :** 3 900 incidents portant sur 1,16 milliard de dollars de tentatives de vol, dont 679 millions de dollars ont été gelés. C’est pourquoi, après un paiement par erreur, le premier appel doit être pour la banque.
- **Microsoft, T3 2026 :** environ 6,2 millions d’attaques par « usurpation d’un contact professionnel » détectées de juillet à septembre 2026. Des entrées en matière génériques comme « Vous êtes à votre bureau ? » en représentaient 82 % en juillet et août, et 79 % en septembre.

## La même décision aux RH et à la paie

Le FBI a aussi décrit le détournement de salaire : un message qui semble venir d’un employé demande aux RH ou au service de paie de modifier son compte de salaire (avis au public de l’IC3 en 2018, en 2019 et en avril 2025). La réponse est la même : confirmez par un contact que vous avez déjà et suivez la procédure de modification.

## Pourquoi ce conseil fonctionne

Répondre à l’e-mail, c’est joindre la personne qui contrôle la boîte mail. Le numéro de la fiche fournisseur était enregistré avant l’arrivée de l’attaquant : il vous permet donc de joindre le vrai fournisseur.
