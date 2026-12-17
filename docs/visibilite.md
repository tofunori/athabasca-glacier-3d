# Athabasca 3D · visibilité du glacier et fumée

[Courbes et photos](https://tofunori.github.io/athabasca-glacier-3d/visibilite.html) · [Données horaires](../public/visibilite.csv) · [Scène de 11 h 51](https://tofunori.github.io/athabasca-glacier-3d/?episode=2023-06-11_18&t=35.85&air=photo&view=webcam&cam=1)

## Le 12 juin 2023 à 11 h 51 en Alberta

Cliquer sur le libellé **Fumée** sous le titre pour alterner les deux rendus. Le panneau **Couches** affiche l’heure de la photographie, le contraste, les réglages de fumée et le profil vertical. Le mode **Avec webcam** est proposé à l’ouverture. L’option **Modèle seul** utilise l’archive sans ajustement photographique.

| Modèle seul | Avec webcam |
| --- | --- |
| ![Belvédère, modèle](air-Ref.webp) | ![Belvédère, webcam](air-Cam.webp) |
| ![Bloc, modèle](air-Model.webp) | ![Bloc, webcam](air-Photo.webp) |

Ces quatre vues sont des rendus WebGL. [Photographie de 11 h](https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield/2023/06/12/small/19-00.jpg) et [photographie de midi](https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield/2023/06/12/small/20-00.jpg) de Pursuit / Skaping.

Les deux rendus conservent environ **146 µg/m³** de PM₂,₅ des feux, **0,66** de ΔAOD à 580 nm, **657 W/m²** de rayonnement incident et **8,71 mg/m²** de dépôt cumulé. Les variables sont interpolées entre 11 h et midi. Le dépôt horaire sec est de 1,31 mg/m²/h. L’image présentée est la plus proche dans l’index, à midi, neuf minutes plus tard. La contrainte visuelle interpole les indicateurs des deux photographies.

Le rendu ajusté conserve un léger voile. La profondeur optique de rendu passe de 0,66 à 0,17 et la part attribuée à la couche basse passe d’environ 60 % à 18 %. Ces deux paramètres sont des choix de représentation. La photo seule ne détermine ni la hauteur du panache, ni la concentration, ni la masse déposée.

## Les six séquences

Le tableau horaire couvre 1 152 heures. Les 720 images disponibles dans l’index ont été traitées. Sur ces images, 374 ont été écartées à cause de la lumière ou des conditions météorologiques et 118 sont ambiguës. Les 228 restantes reçoivent un poids positif avant arrondi. L’algorithme limite effectivement le voile à 77 heures entières, dont 45 associées à RAQDPS et 32 au scénario illustratif de Jasper.

| Épisode | Photos | Heures avec atténuation du voile | Paires utilisables | r contraste et PM₂,₅ | r contraste et ΔAOD |
| --- | ---: | ---: | ---: | ---: | ---: |
| Août 2018 | 0 | 0 | — | — | — |
| Août 2021 | 144 | 0 | 77 | −0,750 | −0,729 |
| Juin 2023 | 144 | 20 | 54 | −0,185 | −0,206 |
| 17–24 août 2023 | 144 | 15 | 63 | −0,782 | −0,446 |
| 26 août–2 septembre 2023 | 144 | 10 | 83 | −0,338 | −0,333 |
| Juillet 2024 | 144 | 32 | — | — | — |

Les corrélations de Pearson portent sur les niveaux horaires bruts avant ajustement. Elles incluent les images ambiguës qui passent le filtre météorologique, pour éviter de choisir uniquement des crêtes nettes. Elles sont descriptives. La météo, l’exposition automatique, les changements de cadrage, la neige et la dépendance temporelle peuvent les influencer. Juin 2023 présente une association faible. Cette comparaison ne permet pas d’attribuer la divergence à une erreur de RAQDPS. La réutilisation des photos pour le rendu exclut une validation indépendante sur ces mêmes images.

## Traitement des photographies

[Le script Python](../cloud/visibility.py) télécharge la taille « small » des images référencées dans le manifeste de l’application. Il vérifie la concordance de l’horodatage Unix et de l’heure locale en Alberta. La synchronisation repose sur l’index fourni. L’horloge physique et l’exposition de la caméra ne sont pas calibrées. Le cache de photos ne fait pas partie du dépôt.

1. Redimensionner en 320 × 144 et mesurer le RVB moyen dans une bande haute de ciel. Un pixel est classé bleu si B − R ≥ 26, B > V, B > 96 et R < 221. La fraction porte sur la bande et ne représente pas la nébulosité du ciel entier.
2. Dans trois fenêtres du massif, mesurer le contraste (P90 − P10) / (P90 + P10) des niveaux de gris avec un dénominateur minimal de 1. Prendre la médiane des trois contrastes.
3. Mettre le poids à zéro si SW↓ < 40 W/m², précipitations ≥ 0,2 mm/h ou fraction de nuages bas ≥ 0,75. Multiplier trois rampes linéaires bornées de 0 à 1 pour la luminosité moyenne (55–100), la fraction de bleu (0,18–0,68) et le contraste (0,15–0,42). Les seuils sont empiriques. La table conserve quatre décimales, le moteur utilise des pourcentages entiers.
4. Entre deux photos, interpoler le poids. Près d’une lacune, le diminuer jusqu’à zéro en 30 minutes. Sans information exploitable, revenir au modèle. Une photo grise ne peut jamais augmenter la fumée.

## Extinction et profil vertical

Le [calcul visuel](../src/smoke.js) emploie le ΔAOD positif comme profondeur optique initiale τ₀. Pour le panache illustratif de Jasper, τ₀ vaut 0,38 fois l’indice de fumée afin de préserver les crêtes. Pour le réglage manuel du laboratoire, le coefficient vaut 0,95. La prévision météo ne comporte pas de fumée issue des archives. Avec la webcam, τ = τ₀ − w × max(0, τ₀ − 0,07). Le plafond de 0,07 à poids maximal est un réglage visuel.

Dans le profil automatique, la fraction basse initiale est 0,18 + 0,58 × P / (P + 80 × τ₀ + 1), avec P en µg/m³. Elle vaut 0,56 en mode illustratif. Pour τ₀ > 0,07, elle est multipliée par 1 − 0,85 × w. Les profils imposés permettent d’examiner la sensibilité de l’image à cette hypothèse.

Le [moteur](../src/glacierScene.js) combine une exponentielle de hauteur caractéristique 850 m et une gaussienne centrée à 1 850 m au-dessus du terrain, d’écart-type 480 m. Le profil diffus répartit la colonne sur 3 km. La transmission du terrain est exp(−∫β ds), calculée en douze points avec β égal à τ multiplié par le profil normalisé. La distance tient compte de l’exagération verticale. L’éclairage du ciel et la lumière diffusée restent approximatifs. Il s’agit d’un rendu monochromatique simplifié de l’extinction et d’une hypothèse de distribution verticale.

## Reproduction et limites

Depuis la racine, avec Python 3.10 ou ultérieur, Pillow et requests, lancer `python cloud/visibility.py /chemin/cache --fetch` puis `npm test` et `npm run build`. Conserver le cache pour pouvoir reproduire les mesures si l’archive externe change. Le CSV inclut les valeurs originales, y compris les dépôts fictifs de juillet 2024. Les champs sans observation restent vides. Une validation physique demanderait des mesures optiques indépendantes, un profil vertical et des mesures de surface pour le dépôt.
