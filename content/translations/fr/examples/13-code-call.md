---
translated_from: 2026-12-11
title: L’appel de l’informatique qui demande votre code
summary: Une personne du « support informatique » dit vous faire passer à de nouveaux paramètres de sécurité et vous demande de lui dicter le code que vous venez de recevoir.

situation: |
  Votre téléphone affiche un SMS : « Votre code de connexion est 482913. Ne le communiquez à personne. » Quelques secondes plus tard, le « Support informatique » appelle. Ils font passer tout le monde à de nouveaux paramètres de sécurité et ont besoin que vous leur dictiez le code pour terminer.

convincing:
  - Le code vient vraiment du système de connexion de votre entreprise. L’attaquant l’a déclenché avec votre mot de passe ou une demande de réinitialisation.
  - L’interlocuteur parle comme l’informatique et reprend le vocabulaire d’un vrai projet.
  - Certaines variantes vous envoient plutôt vers une page qui ressemble à la page de connexion de votre entreprise.

request: Dicter un code à usage unique, ou approuver une demande de connexion que vous n’avez pas lancée.

impact: |
  Le code permet à l’attaquant de finaliser sa connexion ou d’enregistrer son téléphone comme votre second facteur. Des groupes comme Scattered Spider s’en sont servis pour s’introduire dans des entreprises, puis passer au vol de données et au rançongiciel.

do_now: Ne communiquez pas le code. Raccrochez et appelez le support informatique en passant par l’annuaire de l’entreprise.
carry_on: Une vraie équipe informatique ne vous demande jamais de lui dicter un code. Si un changement de sécurité est réel, il sera annoncé et vous le ferez vous-même. Refusez toute demande de connexion que vous n’avez pas lancée.
if_you_acted: Appelez tout de suite le support informatique en passant par l’annuaire. Dites que vous avez communiqué un code, quand, et ce que l’interlocuteur a dit. Il peut réinitialiser votre connexion et supprimer les appareils que vous n’avez pas ajoutés.

illustration:
  caption: D’après l’avis conjoint sur Scattered Spider (CISA, FBI et partenaires) et les recommandations du NCSC britannique de 2025. Le numéro et le code sont inventés.
  panels:
    - alt: Un téléphone affichant le SMS « Votre code de connexion est 482913. Ne le communiquez à personne », et un appel du « Support informatique » qui vous demande de lui dicter le code.
      legend:
        - Un vrai code, déclenché par l’attaquant.
        - "La demande : le lui dicter."

sources:
  - publisher: CISA, FBI et partenaires internationaux
    title: Scattered Spider (AA23-320A)
  - publisher: UK National Cyber Security Centre
    title: Incidents impacting retailers – recommendations from the NCSC
  - publisher: Mandiant (Google Cloud)
    title: "Cybercrime Observations from the Frontlines: UNC6040 Proactive Hardening Recommendations"
    note: Vérification de l’identité des appelants par le support informatique.
---

## Ce que disent les rapports

L’avis conjoint sur Scattered Spider, publié d’abord par la CISA et le FBI en novembre 2023 puis révisé en juillet 2025 avec des partenaires d’Australie, du Canada et du Royaume-Uni, décrit le groupe se faisant passer « pour le personnel informatique et/ou du support de l’entreprise, par appels téléphoniques ou SMS » afin d’obtenir des codes à usage unique, de pousser des employés à approuver des demandes MFA répétées, ou de transférer leur numéro de téléphone vers une carte SIM contrôlée par les attaquants.

## Le même appel, dans l’autre sens

Le schéma fonctionne aussi à l’envers. Les attaquants appellent le **support informatique** en se faisant passer pour un employé qui a perdu son téléphone, et demandent une réinitialisation de mot de passe ou un nouvel appareil MFA. Après les attaques de 2025 contre des enseignes britanniques, le NCSC a conseillé aux organisations de revoir la façon dont le support informatique authentifie le personnel « avant de réinitialiser des mots de passe, en particulier ceux disposant de privilèges élevés ». Mandiant recommande de vérifier chaque appelant, par exemple par une vérification d’identité en vidéo, et de rappeler au numéro enregistré.

**Si vous travaillez au support informatique :** confirmez l’identité par un canal distinct et connu avant toute réinitialisation, et voyez dans l’urgence et le rang hiérarchique des raisons de ralentir, pas d’accélérer.

## Pour les équipes informatiques

Avec une MFA résistante au phishing (clés de sécurité ou clés d’accès), il n’y a plus de code à dicter. Tant qu’elle n’est pas déployée partout, dites clairement au personnel que l’informatique ne demandera jamais de code, et donnez au support informatique une procédure de rappel qu’un attaquant ne peut pas contourner à force de persuasion.
