> [!WARNING]
> Cette application est un prototype indépendant fondé sur des travaux publics de recherche de l’ADEME.
> Elle n’a pas encore été validée par les équipes du projet BRASSE et ne doit pas être confondue avec l’outil officiel en cours de développement.
> Les résultats fournis sont donnés à titre indicatif et doivent être interprétés avec prudence.

# Brasseur d'Air

Application web statique de dimensionnement et de placement de brasseurs d'air plafonniers, basée sur une lecture opérationnelle des publications ADEME du programme BRASSE.

[Accéder à l'application](https://guilamu.github.io/brasseur-dair/)

L'objectif du projet est de proposer un outil simple, pédagogique et directement exploitable pour estimer un calepinage cohérent, visualiser les contraintes principales et affiner son choix de diamètre à l'aide d'un curseur interactif.

Important : ce projet est une implémentation indépendante. Il ne constitue pas un outil officiel ADEME, SURYA Consultants, Envirobat BDM, ISEA Projects ou LASA, et n'engage pas ses auteurs scientifiques.

## Fonctionnalités

- Calcul du nombre de brasseurs, de leur diamètre et de leur position d'après les dimensions de la pièce.
- Comparaison des implantations possibles, de 1 à 12 brasseurs : diamètre, couverture, vitesse d'air et bruit total.
- Modèles testés par BRASSE II qui conviennent à l'implantation, avec la vitesse d'air, l'effet, le bruit et la rallonge de tige de chacun.
- Longueur de tige à prévoir sous un plafond haut.
- Hauteur minimale des pales au choix : 2,13 m (rapport BRASSE) ou 2,30 m, proposée d'office pour les bureaux et les écoles.
- Diamètre libre, à la saisie ou au curseur, avec un diagnostic quand il ne respecte pas les règles.
- Tableau des critères de BRASSE : formule, borne ou cible, valeur de la configuration proposée, et coche quand le critère est respecté.
- Vue en plan, vue en coupe et explication du choix.
- Lien vers le calcul affiché, et fiche imprimable (ou PDF) : sur deux pages, critères vérifiés, explications, comparaison, plans, consignes de pose et métriques.
- Diagramme de Givoni interactif, pour comprendre quand un brasseur d'air suffit.
- Comparatif des 48 configurations testées par BRASSE II, avec la vitesse d'air obtenue sous une limite de bruit choisie.
- Français et anglais, unités métriques et impériales, thème sombre et thème clair.

## Règles appliquées

| Règle | Valeur |
| --- | --- |
| Facteur de couverture (diamètre / racine carrée de la surface de la zone) | de 0,2 à 0,4 |
| Forme de la zone de chaque brasseur | la plus carrée possible, et jamais plus allongée que la pièce (règle 3) |
| Du centre du brasseur au mur | plus que le diamètre |
| D'un centre à l'autre | plus de 2,5 fois le diamètre |
| Du plafond aux pales | 0,35 fois le diamètre, 0,25 au minimum |
| Du sol aux pales, diamètre de moins de 2,13 m | 2,13 m au minimum (2,30 m d'office pour les bureaux et les écoles), 2 fois le diamètre au plus |
| Du sol aux pales, diamètre de 2,13 m et plus | 3,05 m au minimum, de 0,8 à 2 fois le diamètre |

Ces règles sont celles de BRASSE et valent pour tous les usages, écoles comprises. Seule la hauteur minimale de 2,30 m vient du guide BRISE.

Parmi les implantations possibles, l'application préfère le plus grand diamètre, puis les zones les plus carrées. Le rapport classe ces critères sans les pondérer : les poids utilisés dans `moteur.js` sont un choix de cette application. L'autre proposition, quand il y en a une, a des zones au plus 1,25 fois plus allongées que la pièce : cette limite est aussi un choix de l'application.

Vitesse d'air et effet rafraîchissant :

- la vitesse conseillée dépend de l'usage de la pièce ; la vitesse maximale est la médiane des modèles testés de diamètre voisin ;
- effet rafraîchissant (°C) = 3,56 + 1,60 × ln(vitesse en m/s), courbe ajustée sur les mesures de BRASSE II ;
- BRASSE II a mesuré la vitesse d'air au premier et au dernier réglage de chaque modèle. Entre les deux, elle est estimée d'après la vitesse de rotation ;
- le bruit est la puissance acoustique de l'appareil (LwA). Le niveau entendu dans la pièce est en général plus bas.

## Lancer l'application en local

### Option 1 - ouverture directe

Ouvrir le fichier `index.html` dans un navigateur moderne.

### Option 2 - petit serveur local

Depuis la racine du projet :

```powershell
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

Navigateurs conseillés : versions récentes de Chrome, Edge ou Firefox.

## Structure du projet

```text
index.html         calculateur (page d'accueil)
app.js             saisie, résultats et dessins du calculateur
moteur.js          règles de calcul, sans lien avec la page
brasse2.js         mesures BRASSE II, partagées par le calculateur et le comparatif
givoni.html        diagramme de Givoni interactif
comparatif.html    comparatif des 48 configurations testées
i18n.js            textes français et anglais, unités
styles.css         styles, dont la fiche imprimable
fan.svg            logo et icône d'onglet
tests/             tests du moteur et des textes
```

## Tests

Avec Node.js 20 ou plus récent, sans rien installer :

```powershell
node --test
```

## Références et crédits

Cette application s'appuie principalement sur les publications ADEME suivantes :

1. [BRASSE, Brasseurs d'air, une solution de sobriété et d'efficacité](https://librairie.ademe.fr/energies/6791-brasse.html)
   Crédits auteurs indiqués sur la page ADEME : Envirobat BDM, Surya Consultants, ISEA Projects, ADEME.

2. [BRASSE II : Base de données des performances de 50 brasseurs d'air plafonniers à pales](https://librairie.ademe.fr/batiment/9035-brasse-ii-base-de-donnees-des-performances-de-50-brasseurs-d-air-plafonniers-a-pales.html)
   Crédits auteurs indiqués sur la page ADEME : Surya Consultants, LASA.

Sources de travail complémentaires utilisées pour cette application :

- le support de formation SURYA Ingénierie autour du confort thermique et des brasseurs d'air, notamment `Qu'est-ce que le confort ? Comment le brasseur améliore le confort ressenti` ;
- le [guide BRISE](https://www.guide-brise.org), pour la hauteur minimale de 2,30 m et la fiche de pose.

## Positionnement du projet

- Projet indépendant et non officiel.
- Vocation pédagogique et opérationnelle.
- Utilisable pour explorer des ordres de grandeur et des implantations cohérentes.
- Ne se substitue pas à une étude complète d'exécution, à une validation réglementaire ou à un choix constructeur.

## Limites connues

- BRASSE II n'a testé que des diamètres de 71 à 162 cm : au-delà, l'application ne donne ni vitesse d'air ni modèle.
- Les mesures de vitesse valent dans la zone balayée par le brasseur, pas dans les coins de la pièce.
- Le confort réel dépend d'autres paramètres non saisis ici : humidité, température moyenne radiante, vêture, comportement des occupants, géométrie fine du local, obstacles, etc.
- Seules les pièces rectangulaires sont gérées. Les modèles testés ne sont pas un catalogue : certains ne sont peut-être plus vendus.

## Licence

Ce projet est distribué sous licence GNU Affero General Public License v3.0.

Consulter le fichier [LICENSE](LICENSE) pour le texte complet de la licence.

Cette licence est cohérente avec un projet open source destiné à être diffusé largement, y compris lorsqu'il est utilisé au travers d'un service en ligne.

## Historique

### [0.10.3] - 2026-12-24

- Fiche imprimée ramenée à deux pages : les deux vues sont côte à côte et la liste des modèles testés n'y figure plus.
- Vue en coupe : l'étiquette de la hauteur de sécurité ne se superpose plus au premier brasseur.

### [0.10.2] - 2026-12-24

- Écoles : les deux règles ajoutées en 0.10.1 (15 m² par brasseur au plus, écart de 2 fois le diamètre) sont retirées, car elles ne venaient pas de BRASSE. Le calcul suit de nouveau les seules règles de BRASSE, avec un écart de 2,5 fois le diamètre.
- Règle 3 de BRASSE appliquée strictement : une pièce n'est plus découpée en zones plus allongées qu'elle. Un encart propose une autre implantation quand un petit écart à cette règle donne un plus grand diamètre ou une meilleure couverture. Si aucune implantation ne respecte la règle, la meilleure des autres est affichée avec un avis.
- Tableau de tous les critères de BRASSE, avec la formule, la borne ou la cible, la valeur de la configuration proposée et une coche. Il remplace l'ancienne liste de vérifications.
- Critères : la plage de diamètres qui conviennent, et ce qui la limite, est rappelée au-dessus du tableau.
- Fiche imprimée : elle contient aussi les critères, l'explication du choix, la comparaison selon le nombre de brasseurs et les métriques.
- Fiche de pose : consignes reprises du guide BRISE et des règles de BRASSE seulement, avec la source de chacune.
- Vue en plan et vue en coupe : elles ne sont plus déformées après une impression.

### [0.10.1] - 2026-12-24

- Écoles : un brasseur pour 15 m² au plus, et deux brasseurs voisins acceptés à 2 fois leur diamètre. Le calcul conseillait souvent trop peu de brasseurs, par exemple un seul pour une salle de classe de 50 m², là où le guide BRISE en demande quatre.
- Avis affiché quand aucune implantation ne respecte ces 15 m².
- Fiche imprimée : le titre reste visible quand le navigateur n'imprime pas les arrière-plans.
- Thème clair et mobile : unité du diamètre plus lisible, bouton de thème à la taille des autres.
- Tests automatiques sur les exemples de salles de classe des guides.

### [0.10.0] - 2026-12-24

Calculs corrigés :

- Effet rafraîchissant recalculé d'après les mesures de BRASSE II, et vitesse d'air qui dépend enfin de l'usage et du diamètre.
- Hauteur maximale des pales prise en compte, avec 3,05 m au minimum pour les grands brasseurs.
- Choix de la hauteur minimale des pales, à 2,30 m d'office pour les bureaux et les écoles.
- Diamètres conseillés limités à ceux qui existent, et arrondis qui ne font plus échouer une règle respectée.
- Page Givoni : air doux trop sec ou trop humide distingué du besoin de climatisation, et sens de rotation d'été et d'hiver remis à l'endroit.

Nouveautés :

- Modèles testés par BRASSE II qui conviennent à la pièce, du plus silencieux au plus bruyant.
- Longueur de tige à prévoir sous un plafond haut.
- Comparaison des implantations selon le nombre de brasseurs.
- Lien vers le calcul et fiche imprimable pour la pose.
- Comparatif : vitesse d'air de chaque modèle sous une limite de bruit choisie.

Affichage :

- Menu du nombre de brasseurs limité aux nombres possibles, messages clairs pour les saisies hors limites.
- Vue en coupe avec tous les brasseurs de la rangée, dessins ajustés à la largeur de l'écran.
- Tri et filtres du comparatif : les valeurs manquantes ne passent plus les filtres et restent en fin de tri.
- Navigation au clavier, contrastes et textes pour lecteurs d'écran, boutons lisibles sur mobile.

Code : moteur et données séparés de la page, tests automatiques.

### [0.9.5] - 2026-06-19

- Ajout de la page `comparatif.html` présentant un tableau comparatif détaillé des 48 brasseurs d'air plafonniers testés dans le cadre du projet BRASSE II.
- Intégration de cette nouvelle page dans le menu de navigation (header controls) sur toutes les pages du site (`index.html`, `givoni.html`, `comparatif.html`).
- Traduction intégrale bilingue (FR/EN) de la page de comparaison (titres, méta descriptions, filtres de recherche, tableaux et popups de détails) avec le moteur `i18n.js`.

### [0.9.4] - 2026-06-19

- Refonte complète de la responsivité du header pour les écrans mobiles.
- À partir de 768 px : le header se découpe en deux lignes (logo en première ligne, contrôles en seconde ligne).
- En dessous de 540 px : le sous-titre est masqué, le lien « Pourquoi le brasseur d'air ? » se réduit à son icône seule, les switchers de langue et d'unités sont compressés.
- En dessous de 400 px : réduction supplémentaire des icônes et boutons pour tenir sur les très petits écrans sans débordement.

### [0.9.3] - 2026-06-12

- Ajout de la localisation et du support bilingue complet (Français / Anglais) avec bascule en temps réel dans le header.
- Ajout d'une bascule de système d'unités (Métrique / Impérial) adaptant dynamiquement les formulaires de saisie, les plages acceptables, les calculs, les rendus graphiques (Givoni) et les visualisations (vue en plan et coupe).
- Persistance automatique de la langue et du système d'unités sélectionnés dans le `localStorage`.

### [0.9.2] - 2026-05-29

- Ajout de la page pédagogique interactive `givoni.html` présentant le Diagramme bioclimatique de Givoni interactif.

### [0.9.1] - 2026-05-29

- Remplacement du mode « Zone de couchage contre un mur » par un sélecteur du nombre de brasseurs, de 1 jusqu'au nombre optimal calculé.
- Le nombre optimal est sélectionné par défaut ; choisir un nombre réduit adapte automatiquement le diamètre conseillé et signale les éventuelles cellules allongées.
- Remplacement de la grille de « diamètres disponibles sur le marché » par un affichage du diamètre idéal avec plage acceptable et curseur interactif.
- Le curseur met à jour le diamètre du brasseur et le résultat en temps réel.
- Correction d'un arrondi qui affichait un diamètre minimum acceptable incorrect (Math.round → Math.ceil pour le min, Math.floor pour le max).
- Vues en plan et en coupe passées en pleine largeur pour améliorer la lisibilité.
- Ajout d'un thème clair complet avec bascule sombre / clair dans le header (persisté en localStorage).
- Les canvas (plan et coupe) s'adaptent au thème via des variables CSS dédiées.
- Suppression de tout le code lié au mode bed-wall (calculateBedWallMode, calculateBedWallDiagnosticMode, etc.).
- Nettoyage du README : suppression des références obsolètes (mode couverture, diamètres marché), mise à jour de la structure du projet.

### [0.9] - 2026-05-28

- Première version publiable de l'application web statique `Brasseur d'Air`.
- Interface de saisie en temps réel pour les dimensions, l'usage, le mode de couverture et le diamètre manuel optionnel.
- Algorithme de dimensionnement basé sur les règles de calepinage BRASSE et les données exploitées depuis BRASSE II.
- Mode `Couverture uniforme de la pièce`.
- Mode `Zone de couchage contre un mur` pour le confort local ciblé.
- Estimation de la vitesse d'air et de l'effet rafraîchissant.
- Vérification détaillée des contraintes avec accordéon ouvert automatiquement en cas d'échec.
- Explication textuelle du choix retenu.
- Vue en plan et vue en coupe avec mise en évidence visuelle des contraintes non respectées en mode diagnostic.
- Diagnostic spécifique quand un diamètre manuel est saisi et sort de l'enveloppe compatible.
- Affichage des diamètres disponibles sur le marché avec recommandation visuelle.
- Note d'usage recommandant une fixation sur rotule/pivot pour l'acoustique et la pérennité.
- Footer de crédits avec liens vers les publications ADEME BRASSE et BRASSE II.
- Header documenté, avec lien interne vers les crédits du footer.

#### Notes

- Cette version est une implémentation indépendante fondée sur des travaux publics ADEME / BRASSE.
- Elle doit être considérée comme un outil d'aide et non comme une validation de conception définitive.
