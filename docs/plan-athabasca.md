# Athabasca 3D · du survol à l’observatoire scientifique

**Plan de réalisation et critères de validation · 17 décembre 2026**

L’objectif est de suivre une même vallée sous différentes conditions de lumière, de précipitations et de fumée. Le spectateur doit pouvoir reconnaître le relief, identifier la date et comprendre pourquoi la surface change. Pour chaque changement visible, il faut pouvoir retrouver une entrée, une hypothèse de calcul ou un choix graphique.

La version interactive et la production vidéo utilisent les mêmes heures d’archive. La scène Blender fournit un contrôle du relief, des matériaux et de la lumière. Le passage à un jumeau numérique nécessitera des validations indépendantes et une mise à jour des surfaces.

## 1 · Parcours déjà disponibles

| Parcours | Action | Ce qu’il faut regarder |
| --- | --- | --- |
| Relief | Ouvrir le survol du 12 août 2021, puis la carte et la vue Terrain | Échelle verticale de 1, position du front, visibilité du lac et lisibilité du relief |
| Orage | Lancer le récit puis ouvrir le 18 août 2023 à 6 h | Distinguer la concentration, le flux de dépôt et l’intensité de la pluie |
| Couverture | Le 19 août à 9 h puis à 14 h, choisir la comparaison sans neige récente | Suivre la baisse du stock de neige tandis que le cumul de dépôt persiste |
| Eau | Ouvrir Analyse puis Cycle de l’eau | Comparer la neige retenue, son âge et le drainage aux sept altitudes |
| Rayonnement | Dans Analyse, choisir Optique · BioSNICAR | Faire varier un seul paramètre et lire les deux albédos et leur différence |
| Terrain | Dans Analyse, choisir Terrain · 2018 puis une date | Comparer l’image de la moraine et l’albédo journalier à la station puis ouvrir cette journée en 3D |

## 2 · Livrables des deux versions

**Observatoire interactif.** Three.js charge le MNT, l’imagerie satellite et les six séries. La chronologie contrôle la lumière, la météo, le bilan par altitude et les comparaisons. L’interface présente séparément les observations, les scénarios optiques et les paramètres manuels. Les données ponctuelles de la station ne sont pas interpolées sur tout le glacier.

**Cinéma.** Le [moteur de capture](../cloud/studio.py) reconstruit une image pour chaque instant demandé. Les segments peuvent être calculés indépendamment, puis assemblés dans l’ordre. Le premier film de contrôle vise 600 images en 50 s à 960 × 540. Le fichier de contrôle vérifie les dimensions, le nombre d’images décodées et la durée. Le mode sans texte conserve les effets et les prises de vue. Le [rapport de production et le MP4](https://github.com/tofunori/athabasca-glacier-3d/actions/runs/50095882512/artifacts/17137720575) confirment une durée de 50,000 s et 600 images décodées. Une production UHD animée exige un budget de calcul distinct.

**Blender.** Le [carnet hébergé](../cloud/Athabasca.ipynb) génère un maillage au pas du fichier fourni, des coordonnées UV, les textures incorporées et trois caméras perspectives en plus de la vue de référence. Dans [le script Cycles](../cloud/relief.py), le masque satellite module la rugosité. Les irrégularités de surface ont une origine procédurale. L’orientation du Soleil reprend le 12 août 2021 à 14 h MDT. La puissance de la source et la lumière diffuse sont des choix de rendu. Le [calcul de référence](https://github.com/tofunori/athabasca-glacier-3d/actions/runs/50097692358/artifacts/17135073982) a produit la scène Blender et un PNG de 3 840 × 2 160 pixels avec Blender 5.3.1 sur processeur. Le fond satellite contient déjà des ombres. Le rendu n’est donc pas une mesure photométrique.

## 3 · Données et qualification

### A. Cohérence des entrées et domaine

**Réalisé.** [Manifeste](../cloud/manifest.json) avec empreintes SHA-256, tailles, nombres d’heures, totaux par voie et contrôles d’arrondi. Les heures sont contrôlées avant affichage. Le dépôt reste indisponible pour la prévision et le feu de Jasper est illustratif. Le cumul agrégé reste unique à chaque heure, y compris dans le mode cartographique.

**À obtenir.** Champs signés FireWork et noFire avec unités et conventions de temps, masques des pixels d’extraction, poids, grille et date des contours. Refaire le calcul de EC, POM et SOM séparément, puis comparer l’agrégat aux séries publiées. Résoudre les écarts signalés dans [le guide](observatoire.md) avant toute présentation d’une part saisonnière.

**Critère.** Conserver les différences signées à l’ingestion. Ne passer aux réservoirs de masse que si la signification physique des entrées est établie. Documenter toute correction avec sa valeur initiale.

### B. Terrain, échelle et orthophoto

**Vérifié.** La recherche STAC de RNCan avec l’emprise −117,36 à −117,17° E et 52,14 à 52,26° N ne renvoie aucune acquisition dans la collection hrdem-lidar. L’empreinte générale de la mosaïque à 1 m recoupe cette zone, mais [le contrôle des polygones de couverture](../cloud/couverture.py) de la tuile 3_4 donne 0 m² pour le terrain et la surface. Empreinte SHA-256 du fichier de couverture contrôlé, `e923eb6b6a930a3b5685c4db5b2ae2bd6dfd64ad9d5683f88eb248975e1eb3e0`. Ce résultat concerne cette source et cette version.

**Prochaine acquisition.** Chercher un levé aérien ou photogrammétrique daté du même été. Rassembler référentiel horizontal, hauteur orthométrique ou ellipsoïdale, géoïde, date de vol, masque de lacunes et licence. Recaler les surfaces sur la roche stable. Distinguer le décalage de référentiel du mouvement de la glace.

**Prototype et décision.** Essayer une zone au front de 500 × 500 m avec niveaux de détail emboîtés. Calculer le biais médian et le 95ᵉ centile sur roche stable, vérifier les coutures à basse altitude et conserver les lacunes identifiées. Le relief GLO-30 reste la référence en l’absence de couverture plus fine. Une vue à hauteur humaine n’implique pas une précision centimétrique.

### C. Photographies et géométrie

**Réalisé.** Huit vues vers 13 h du 21 au 28 août 2018 depuis la moraine. Les heures viennent de l’EXIF. Le fuseau de l’appareil reste à confirmer. Les photos Skaping et cette série proviennent de points de vue différents. [Calage](../cloud/calage.py) à centre connu avec séparation des points d’ajustement et de contrôle. Le test synthétique vérifie la détection d’un déplacement artificiel de 16 pixels.

**Concordance horaire.** Les 192 horodatages locaux coïncident, sans décalage supplémentaire. Pour les cinq variables, les 960 écarts sont dans la tolérance de l’arrondi de l’application. Les erreurs absolues moyennes sont de 0,02538 °C pour la température, 0,02384 point pour l’humidité relative, 0,02447 m/s pour le vent, 0,15786 W/m² pour SW↓ et 0,24602 W/m² pour LW↓. Il s’agit d’un contrôle sur les mêmes entrées. Les images de la moraine et l’albédo journalier de la station offrent une référence de terrain supplémentaire.

**Calage réel.** Pour chaque appareil, documenter position, hauteur du trépied, orientation et recadrage. Déterminer au moins six points d’ajustement et quatre points de contrôle sur des sommets et des ruptures de pente fixes. Exclure le front glaciaire. Ajuster la focale et l’orientation, tracer les résidus selon la distance au centre de l’image, vérifier ensuite sur une autre journée claire.

**Cible proposée.** Médiane des erreurs de contrôle sous 10 pixels à largeur normalisée de 1 920 pixels. Publier également le 95ᵉ centile, les résidus et les changements de pose. Conserver l’indication « cadrage approximatif » en attendant.

### D. Eau et neige

**Réalisé.** Chaque heure, le modèle répartit les précipitations autour de la limite pluie/neige et actualise le stock solide. La neige fraîche a un âge nul. L’âge existant augmente d’une heure et se mélange en proportion de la masse. La fonte retire une part homogène du stock. Le liquide retenu est limité à 5 % de l’équivalent en eau solide, le reste est évacué. Le test impose la fermeture du bilan à chaque heure et la remise à zéro de l’âge après fonte totale.

**Rendu.** Trois profils verticaux interpolés modulent la couleur de la neige, sa rugosité et les films d’eau. Le temps caractéristique illustratif de vieillissement est de 48 h. La série de neige archivée continue de déterminer l’étendue visuelle. Le modèle de particules conserve son propre lessivage en fonction de la pluie et de la fonte. Le drainage du nouveau bilan d’eau ne constitue donc pas encore une validation du transport des impuretés.

**Étape suivante.** Ajouter densification, regel, conduction et évolution de la taille effective des grains après contrôle des entrées. Confronter la phase et l’apparition de glace nue à des images datées, la variation de hauteur à un capteur de distance et le bilan énergétique à une station. Comparer à une règle simple utilisant uniquement la température.

### E. Albédo, carbone et énergie

**Réalisé.** Le [calcul BioSNICAR](../cloud/optique.py) utilise la version `fe74eeef2999fd285f3dc06c47b0f0e1a36a17a6` et le solveur adding-doubling. Soixante combinaisons couvrent trois angles zénithaux, quatre rayons de grains et cinq concentrations. Le schéma utilise 2 cm de neige sur 1 m de neige propre, une masse volumique de 350 kg/m³, des sphères sèches et un éclairage direct. Les douze longueurs d’onde affichées servent à lire la forme du spectre. L’albédo intégré vient des 480 bandes du modèle.

À 50°, pour un rayon de 250 µm et 100 ng/g dans la couche supérieure, le calcul donne 0,77694 pour la référence et 0,76567 pour le scénario. Avec 500 W/m² incidents, la différence vaut environ 5,64 W/m². Ce cas de sensibilité ne reconstitue aucun événement particulier.

**Données nécessaires au couplage.** Fraction de carbone noir réellement absorbant, concentrations mesurées et profondeur de mélange, état des grains, eau liquide, poussières, propriétés des aérosols et partage direct/diffus. Ne jamais convertir tout le flux EC + OM en carbone noir. Prévoir une paramétrisation distincte pour la glace vive.

**Validation.** Réserver des journées puis un épisode complet hors ajustement. Comparer uniquement des albédos absolus au même endroit et sur la même durée. Calculer biais, erreur absolue moyenne et couverture des intervalles, avec séparation des périodes de neige et de glace. Un effet attribuable aux feux demande un scénario contrefactuel.


### F. Atmosphère, relief et visibilité

**Réalisé.** La transparence dépend de la distance traversée, de la hauteur au-dessus du relief, de la couverture basse et de l’humidité. Les profils vallée, altitude et diffus permettent des comparaisons à géométrie constante. Le récit permet de passer d’une nuit chargée en particules à une journée peu chargée où les nuages réduisent la visibilité.

**Prochaine étape.** Photographier les mêmes crêtes dans des conditions dégagées puis enfumées. Utiliser des régions fixes excluant les surfaces mobiles et les zones saturées. Séparer le traitement des aérosols, des précipitations, de la brume d’eau et de l’exposition automatique de l’appareil. Comparer la perte relative de contraste à plusieurs distances. Conserver les jours de plafond bas comme contrôle négatif de la teinte de fumée.

### G. Qualité graphique et ressources

**Contrôles disponibles.** Compilation, tests de calcul, parcours Chrome avec accélération logicielle, captures mobile, panneaux scientifiques, carte et quatre plans. Le mode de mesure effectue un préchauffage puis trois répétitions de cinq plans pour chaque profil. Le temps complet inclut la synchronisation du tampon d’image et ne représente pas un chronométrage GPU pur.

**Cible sur serveur graphique.** Fixer la machine et le navigateur, tester 1 920 × 1 080 puis 3 840 × 2 160. Collecter au moins 300 images par plan, par profil et par répétition. Mesurer les temps CPU et GPU séparément, les décrochages, les requêtes et les textures. Pour l’interaction à 30 images/s, viser un 95ᵉ centile inférieur à 33,3 ms. Diminuer d’abord les ombres et le nombre de pas de brume, préserver les échelles et les heures. Ne déduire aucune fréquence interactive des captures hors ligne.

## 4 · Ordre des prochaines décisions

| Étape | Entrée nécessaire | Travail à faire | Décision |
| --- | --- | --- | --- |
| 1. Géométrie | Orthophoto datée, points fixes | Recalage du MNT, pose des caméras, contrôle sur points réservés | Autoriser ou écarter la superposition métrique |
| 2. Météo | Séries complètes, fuseaux et drapeaux de qualité | Contrôler phase et visibilité par type de temps | Autoriser une comparaison minute à minute ou rester à la journée |
| 3. Dépôt | Grilles originales et métadonnées | Rapprocher cumuls et totaux saisonniers | Autoriser des flux spatialisés ou conserver la série agrégée |
| 4. Optique | Mesures de particules, grains et humidité | Tester le passage de la masse à la concentration puis l’albédo | Autoriser le couplage aux épisodes ou maintenir les scénarios séparés |
| 5. Production | Matériel de calcul documenté | Vérifier les quatre cadrages, la luminance nocturne et la cadence | Dimensionner le film UHD complet après essai sur un extrait de 5 s |

**Critère de diffusion.** Les essais de code et la concordance avec les données sources permettent une démonstration pédagogique. Une qualification de jumeau numérique validé requiert une vérification indépendante de la géométrie et des grandeurs physiques, avec les incertitudes et le domaine de validité.

## 5 · Reproduction dans le nuage et crédits

- [Acquisitions RNCan](https://datacube.services.geo.ca/en/viewer/elevation/index.html) et [polygones de couverture](https://canelevation-dem.s3.ca-central-1.amazonaws.com/hrdem-mosaic-1m/3_4-mosaic-1m-coverage.gpkg). Utiliser Python avec NumPy, requests, pyproj et Shapely pour le contrôle de la couverture.
- C. Aubry-Wake (2021), [Athabasca Glacier timelapse imagery and AWS meteorological data, 2015–2020](https://www.hydroshare.org/resource/5ef34291cdcd44a4ac2dcdddbaa0e310/), HydroShare, CC BY. La notice en ligne indique [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) et le résumé embarqué indique [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). [Le script des observations](../cloud/terrain_2018.py) contrôle les sommes de contrôle de la source et extrait les dates retenues. [Le script des photos](../cloud/photos.py) prend en argument l’archive Athabasca_MoraineTimelapse_2018.zip et réduit huit vues à 448 × 336 sans recadrage. Les valeurs sont issues de séries nettoyées et complétées par la source.
- [BioSNICAR](https://github.com/jmcook1186/biosnicar-py/tree/fe74eeef2999fd285f3dc06c47b0f0e1a36a17a6), J. Cook, [licence MIT](../cloud/BioSNICAR-LICENSE.txt). Dans une session distante, extraire cette révision, installer ses dépendances et passer le répertoire extrait en argument à `python cloud/optique.py` depuis la racine du projet. Conserver l’empreinte de la configuration et les 60 lignes produites. Voir [les unités des paramètres](https://biosnicar.vercel.app/fundamentals/inputs).
- [Workflow](../.github/workflows/observatoire.yml). Sur la branche de travail, les contrôles accompagnent chaque envoi. Les marqueurs `[film-50s]` et `[cycles-4k]` dans le message de révision activent séparément l’assemblage vidéo et l’image Blender. Les archives de production sont conservées 60 jours selon le réglage demandé à GitHub Actions.
