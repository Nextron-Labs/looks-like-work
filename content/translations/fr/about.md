Ce guide aide les personnes qui ne travaillent pas dans l’informatique à reconnaître le phishing qui ressemble à du travail ordinaire : un fichier partagé, un lien de réunion, un test de code, un appel de « l’informatique », les nouvelles coordonnées bancaires d’un fournisseur. Chaque exemple part d’une situation que vous reconnaîtrez, explique pourquoi elle est convaincante et donne une chose à faire quand vous êtes pressé, ainsi qu’une façon sûre de terminer ce que vous faisiez.

## Comment les exemples ont été choisis

Nous sommes partis de ce qui est courant. Le rapport de Microsoft sur les menaces par e-mail de juillet à septembre 2026 sert de référence pour l’e-mail, et les autres rapports ci-dessous complètent le tableau pour les appels, les SMS et les paiements. Nous avons ensuite gardé quelques cas ciblés, comme le test de code du recruteur, la visioconférence truquée par deepfake et l’application connectée au CRM, parce que chacun enseigne une décision que les cas courants n’abordent pas.

Les exemples sont regroupés selon la **décision** que vous devez prendre, et non selon la technologie : avant de vous connecter ou de saisir un code, avant d’exécuter ou d’installer quelque chose, avant de laisser entrer quelqu’un, et avant que de l’argent ne parte. La façon dont l’attaque **arrive** (e-mail, Teams, téléphone, SMS) et **les personnes qu’elle vise le plus souvent** sont indiquées séparément, car la même décision se présente à différents endroits.

Chaque exemple renvoie aux rapports d’origine, avec leur date de publication et la date à laquelle nous avons revu l’exemple pour la dernière fois. Quand nous avons adapté un cas, nous le disons. Par exemple, le scénario du lien de réunion remplacé transpose dans un contexte commercial un cas signalé par l’Office fédéral de la cybersécurité (OFCS) suisse, dans lequel un prétendu acheteur avait envoyé un nouveau lien de réunion. Nous n’avons trouvé aucun rapport primaire sur cette situation commerciale précise, et la décision que doit prendre l’employé est la même. Les citations tirées de sources en anglais sont traduites par nos soins.

## Ce qui est courant en ce moment

Pour chaque chiffre ci-dessous, nous indiquons qui l’a mesuré, ce qui a été compté, et quand. Ces chiffres ne comptent pas les mêmes choses : on ne peut donc ni les additionner ni les comparer directement.

- **Volume de phishing par e-mail (Microsoft, publié le 5 novembre 2026).** Microsoft Defender a détecté environ 7,3 milliards de menaces de phishing par e-mail de juillet à septembre 2026. Dans 94 à 96 % des attaques contenant un lien ou un fichier, le but était un site de phishing ou une fausse page de connexion. En septembre, 3,1 millions d’attaques plaçaient une « vérification humaine » (CAPTCHA) devant la fausse page, et Microsoft a compté environ 141 000 tentatives d’appels Teams malveillants sur le trimestre. Ce sont des détections. Elles ne montrent pas combien de messages ont été ouverts ni combien de comptes ont été piratés.
- **Pages de « vérification humaine » (Microsoft Digital Defense Report, octobre 2025).** Dans les notifications envoyées par le service Defender Experts de Microsoft de juillet 2024 à juin 2025, ClickFix (de fausses vérifications qui vous demandent de coller une commande) était le moyen le plus courant par lequel les attaquants obtenaient un premier accès, avec 47 %, devant le phishing avec 35 %.
- **Pertes liées à la compromission de messagerie professionnelle (FBI IC3, publié en avril 2026).** En 2025, l’Internet Crime Complaint Center du FBI a reçu 24 768 plaintes pour compromission de messagerie professionnelle (BEC), avec environ 3,05 milliards de dollars de pertes déclarées, contre 21 442 plaintes et 2,77 milliards de dollars en 2024. Son Recovery Asset Team a traité environ 3 900 incidents en 2025, portant sur environ 1,16 milliard de dollars, et a gelé environ 679 millions de dollars. Signaler vite, ça compte.
- **Cartes cadeaux dans la compromission de messagerie professionnelle (APWG, publié le 7 décembre 2026).** Dans les attaques observées par Fortra, l’un des contributeurs de données de l’APWG, de juillet à septembre 2026, des cartes cadeaux étaient demandées dans 55 % des cas de compromission de messagerie professionnelle, et des virements dans 16 %. L’APWG a recensé 1 241 471 sites de phishing uniques sur le même trimestre.
- **SMS de livraison (FTC américaine, publié le 14 avril 2025).** Les faux problèmes de livraison de colis étaient l’arnaque par SMS la plus signalée en 2024, d’après un codage manuel, par le personnel de la FTC, d’un échantillon aléatoire de 1 000 signalements de fraude par SMS. Les pertes déclarées pour l’ensemble des arnaques par SMS en 2024 s’élevaient à 470 millions de dollars.
- **Combien d’organisations sont touchées (gouvernement britannique, publié le 30 avril 2026).** Dans la Cyber Security Breaches Survey 2025/2026 du Royaume-Uni, 43 % des entreprises ont signalé une violation ou une attaque au cours des 12 mois précédents. Le phishing était de loin le type le plus courant : 38 % de l’ensemble des entreprises, soit 88 % de celles qui en ont signalé une.
- **Violations impliquant des personnes (Verizon DBIR, publié le 19 mai 2026).** Parmi les violations du jeu de données 2026 de Verizon, qui couvre environ la période de novembre 2024 à octobre 2025, une personne était impliquée (parce qu’elle a été trompée, a commis une erreur ou a fait un mauvais usage de ses accès) dans 62 % des cas. L’ingénierie sociale était le schéma principal dans 16 % des cas.

## À propos des images et des clips

Chaque écran de ce guide est une **reconstitution originale**, dessinée pour illustrer l’idée, et non une capture d’écran d’une vraie attaque. Les noms, entreprises, adresses, numéros de téléphone, codes et QR codes sont inventés et ne fonctionnent pas. Les domaines se terminent par `.example`, qui ne peut jamais être enregistré. Les commandes sont écrites sous une forme sûre qui ne s’exécute pas si on les colle. Les vrais noms de produits comme Microsoft Teams, Zoom ou Salesforce ne servent qu’à décrire ce que voient les employés. Ce guide n’est affilié à aucune de ces entreprises, et leurs logos ont été volontairement omis.

Le parcours ne vous demande jamais de saisir un mot de passe, un code ou quoi que ce soit d’autre. Les écrans de connexion et d’approbation sont toujours des images.

Les courts clips sont réalisés à partir des mêmes images. Ils sont muets, les sous-titres font partie de l’image, et chacun est accompagné d’une version texte en dessous.

## Rester à jour

Chaque exemple indique la date de sa dernière relecture. Les liens ont été vérifiés pour la dernière fois le 11 décembre 2026. Cette édition est destinée à 2027. Si quelque chose ici n’est plus à jour, ou si vous avez vu une variante de ces attaques qui mériterait d’être ajoutée, prévenez l’équipe qui tient ce guide à jour.

## L’utiliser dans votre organisation

Le guide est open source sous licence MIT, et ses polices (Atkinson Hyperlegible Next et Mono) sont sous licence SIL Open Font License. Pour l’utiliser ailleurs, créez un fork du dépôt, indiquez votre contact de signalement dans `config.yaml`, puis reconstruisez le site. Le README explique comment faire, et comment ajouter ou mettre à jour un exemple.
