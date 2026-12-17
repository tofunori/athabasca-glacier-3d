# Athabasca 3D · guide de l’observatoire

![Vue de survol calculée sous Chromium avec le rendu logiciel du serveur](observatoire.jpg)

Le survol démarre le 12 août 2021 à 14 h en Alberta. La lecture est en pause. Les [fonds Sentinel-2 et les profils du glacier](surfaces.md) portent leur propre date. Le 17 août 2021 à 9 h 15, la météo et le dépôt sont associés à une image du 12 août 2021.

## Parcours de démonstration

1. Choisir le 17–24 août 2023 et ouvrir **Analyse**. Le curseur orange relie huit séries à la même heure. Cliquer sur une courbe puis revenir à la scène pour voir cette heure.
2. Le 18 à 6 h, lire le pic d’apport. Comparer avec les précipitations à 7 h et les PM₂,₅ à minuit. Ces trois maxima sont décalés.
3. À 13 h, ouvrir **Comparer** puis **Photo Skaping**. L’archive dépend du service externe. Vérifier l’heure de la photo, la perspective et les nuages bas avant d’interpréter la visibilité. Seules les heures disposant d’une référence sont illustrées.
4. Le 19 à 9 h puis à 14 h, retirer la neige récente à gauche. Le cumul reste à 153,99 mg/m² tandis que la série de neige passe de 5,5 à 0,4 mm équivalent eau. Comparer aussi le stock exposé dans Analyse.
5. Utiliser **Récit · 50 s** pour le parcours automatique. **H** masque les commandes, **B** ouvre le comparateur et **Échap** permet d’en sortir. À petite largeur, les caméras et les réglages se trouvent dans **Vues et outils**.

## Ce qu’indiquent les résultats

| Élément | Interprétation |
| --- | --- |
| Cumul EC + OM | Carbone élémentaire et matière organique. Une seule série par épisode. La carte applique la valeur au masque optique de neige et glace sur une échelle linéaire de 0 à 200 mg/m². Le masque ne délimite pas le glacier RGI. |
| Surface | La grille de base de 448 × 448 sommets sur 11 km est raffinée localement. Le MNT est complété par une couronne de 35 km. Les microstructures, la rugosité et l’aspect humide sont synthétiques. |
| Panache | Les trois profils et la dérive visuelle représentent des hypothèses de distribution verticale et de déplacement. Aucune inversion de visibilité. Le vent déplace les motifs à vitesse réduite. |
| Comparaison | Chaque demi-vue utilise la même caméra et la même heure. Enlever un effet visuel conserve les autres entrées, y compris le rayonnement de la série. La photo est recadrée et reste approximative. |
| Stock exposé | Sept colonnes altitudinales indépendantes. Même flux entrant partout. Les colonnes à 2 050, 2 650 et 3 400 m pilotent la teinte interpolée. La neige de l’archive et la neige du calcul de sensibilité sont deux séries distinctes. |
| Bilan | À chaque heure, apport puis enfouissement, remobilisation par la fonte et évacuation par l’eau. Somme des apports = exposé + enfoui + évacué. Chaque épisode commence à zéro. La somme des apports horaires arrondis peut différer du cumul archivé. |
| Énergie | −Δα × SW↓ à partir de la valeur indicative de l’archive. Une heure à 1 W/m² correspond à 0,0036 MJ/m². Cette intégration suppose des moyennes horaires. Elle ne valide ni une fraction de fonte ni un modèle optique. |
| Jasper et prévision | Pour Jasper, l’indice de fumée et les apports sont illustratifs. La prévision Open-Meteo ne contient aucun dépôt. |

Les paramètres de [physics.js](../src/physics.js) sont exploratoires. La partition linéaire s’étend à ±100 m autour de la limite pluie/neige. La température baisse de 6,5 °C par km par rapport à 2 180 m. Le terme d’enfouissement suit 1 − exp(−neige/2,6). L’export suit 1 − exp(−k × eau/10) avec k = 0,25 et deux sensibilités 0,1 et 0,5. Ce sont des choix de simulation à calibrer. Le rendu ne modifie jamais les données sources.

Le 31 août 2023, les sommes horaires donnent 41,55 mg/m² humides sur 42,21. Les cumuls sur huit jours de 198,57 et 143,92 mg/m² dépassent des références saisonnières de 159,07 et 43,4. Les parts saisonnières sont exclues en attendant les définitions, grilles et poids d’extraction d’origine. Conserver séparément les différences signées FireWork − noFire lors d’une reprise des archives. Le bilan actuel accepte uniquement les apports non négatifs du jeu distribué.

## Calcul distant et contrôles

GitHub Actions vérifie [les empreintes et les totaux](../cloud/manifest.json), exécute les tests Node, compile avec Vite et lance Chrome dans un environnement Ubuntu. Les requêtes externes sont bloquées dans ce test. L’archive de la tâche contient le site compilé et les captures. Aucun déploiement automatique. Les services externes et les performances d’un appareil réel restent à qualifier.

Dans une session Linux hébergée, après la compilation et l’installation de Playwright et de Chrome, les modes suivants utilisent la même scène.

| Commande sur le serveur | Sortie |
| --- | --- |
| `python cloud/studio.py --browser /usr/bin/google-chrome` | Captures de contrôle, rapport et essais d’interface |
| `python cloud/studio.py --benchmark --browser /usr/bin/google-chrome` | Cinq plans, trois répétitions après préchauffage, trois profils. Le 95ᵉ centile inclut une lecture synchrone de pixel. Il ne mesure pas le seul temps GPU. |
| `python cloud/studio.py --film --width 1920 --fps 24 --browser /usr/bin/google-chrome` | 1 200 images puis MP4 avec FFmpeg. Ajouter `--clean` pour enlever le texte. Un cache distinct par empreinte de compilation, taille, fréquence et variante permet la reprise. |
| `python cloud/test_calage.py` | Test synthétique avec NumPy et SciPy |
| `python cloud/calage.py points.csv --centre E N H --size W Hpx` | Ajustement à centre connu et focale inconnue. Repères en mètres et pixels, schéma dans [calage.py](../cloud/calage.py). |

Les onglets Optique et Terrain ainsi que la production vidéo sont décrits dans le [plan détaillé](plan-athabasca.md). Le [carnet Colab](../cloud/Athabasca.ipynb) utilise Blender pour reconstruire le terrain central à partir d’une révision figée. La vue de référence utilise la position solaire du 12 août 2021 à 14 h MDT et une intensité illustrative. Les trois caméras supplémentaires reprennent les axes de Three.js. Le rendu Cycles est indépendant des shaders WebGL.

## Avant une exploitation scientifique

- Relever au moins six points fixes répartis dans chaque cadrage et réserver quatre autres points au contrôle. Documenter les recadrages et la distorsion. Cible proposée de 10 pixels de médiane à 1 920 pixels de large, avec publication du 95ᵉ centile. La pose calculée n’est jamais appliquée automatiquement.
- Obtenir les champs d’origine, les poids des pixels et les mesures de surface. Valider la masse, la phase et le rayonnement sur un épisode indépendant avant tout ajustement optique.
- Conditionner la géométrie du premier plan à des données plus fines avec date et licence établies. Conserver l’étiquette de détail synthétique jusque-là.
- Vérifier sur machine graphique distante le temps d’image, la mémoire et la continuité du film complet avant diffusion. Ne pas redistribuer les photos de tiers sans droits.
