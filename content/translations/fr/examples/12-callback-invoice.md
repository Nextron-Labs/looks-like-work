---
translated_from: 2026-12-11
title: La facture qui vous demande d’appeler
summary: Un e-mail annonce qu’un abonnement a été renouvelé et que vous avez été débité. Il n’y a pas de lien, seulement un numéro à appeler pour annuler.

situation: |
  Un e-mail indique que votre abonnement annuel « Data Protection Pro » a été renouvelé pour 389,99 €. Vous n’en avez jamais entendu parler. Pour annuler sous 24 heures, il faut, d’après l’e-mail, appeler le service de facturation. Au téléphone, un agent sympathique explique qu’il doit se connecter à votre ordinateur pour traiter le remboursement.

convincing:
  - Sans lien ni pièce jointe, il semble inoffensif et passe les filtres.
  - Un prélèvement que vous ne reconnaissez pas vous pousse à agir vite.
  - "C’est vous qui appelez : vous avez l’impression de garder le contrôle."

request: Appeler le numéro, puis installer un outil d’accès à distance ou laisser l’agent se connecter pour « traiter le remboursement ».

impact: |
  L’« agent » prend le contrôle de votre ordinateur, copie rapidement des données, puis fait chanter l’entreprise. En mai 2026, le FBI a averti que le même groupe envoie aussi de faux techniciens informatiques en personne dans les bureaux, si l’accès à distance échoue, pour y brancher un périphérique de stockage.

do_now: N’appelez pas le numéro indiqué dans l’e-mail. Si un prélèvement vous inquiète, vérifiez vous-même votre relevé de carte ou le site web du fournisseur.
carry_on: Les abonnements de l’entreprise passent par les Achats ou l’informatique, qui peuvent confirmer en quelques minutes si un renouvellement existe. Signalez l’e-mail.
if_you_acted: Mettez fin à la session et indiquez tout de suite à l’informatique quel outil vous avez installé et quand. Laissez l’ordinateur allumé et laissez l’informatique le vérifier.

illustration:
  caption: D’après les mises en garde du FBI sur le Silent Ransom Group (mai 2025 et mai 2026). L’entreprise, la commande et le numéro sont inventés.
  panels:
    - alt: "Un e-mail de « SecureBilling Services » qui annonce « Abonnement annuel renouvelé : 389,99 € », sans lien, avec seulement « Appelez-nous » et un numéro de téléphone pour annuler sous 24 heures."
      legend:
        - Un prélèvement inattendu pour vous faire réagir.
        - Il n’y a pas de lien. Le piège, c’est le numéro de téléphone.

sources:
  - publisher: FBI
    title: Silent Ransom Group Targeting Law Firms (Private Industry Notification 20250523-001)
  - publisher: FBI
    title: Silent Ransom Group Impersonating IT Personnel through Social Engineering (FLASH-20260526-01)
---

## Ce que disent les rapports

Le FBI a décrit un groupe qu’il appelle Silent Ransom Group (également connu sous le nom de Luna Moth), qui cible de façon constante les cabinets d’avocats américains depuis le printemps 2023, ainsi que des organisations de l’assurance, de la finance et de la santé. Historiquement, le groupe envoyait des e-mails au sujet de petits frais d’abonnement ; pour annuler, la victime appelait le numéro, et l’« agent » lui envoyait par e-mail un lien vers un logiciel d’accès à distance. Une fois connecté, le groupe copiait rapidement des données, puis exigeait un paiement, en appelant parfois des employés et des clients pour accentuer la pression.

En mai 2026, le FBI a signalé que le groupe appelle désormais aussi le personnel, ou lui envoie un e-mail l’invitant à appeler « l’informatique », et que si la session à distance échoue, il envoie quelqu’un au bureau pour brancher un périphérique de stockage : « l’acteur malveillant dit à la victime qu’il doit faire une image de l’appareil ».

## Pour l’informatique et les responsables des services généraux

Le FBI recommande de vérifier l’identité des visiteurs et de conserver une copie de leur pièce d’identité, de fixer une règle claire sur la manière dont l’informatique s’identifie auprès du personnel, d’utiliser une authentification multifacteur (MFA) résistante au phishing, et de désactiver l’accès à distance et l’installation de disques externes sur les machines sensibles.

## Pourquoi cet exemple figure dans le guide

Il enseigne une décision que les autres exemples n’abordent pas : l’étape dangereuse, c’est *vous* qui passez l’appel. Un numéro figurant dans un e-mail inattendu est celui de l’attaquant, aussi officiel qu’il paraisse.
