# Athabasca 3D · observatoire glaciaire

Explorer le glacier Athabasca dans le champ de glace Columbia, suivre un épisode de fumée et distinguer le dépôt cumulé des particules encore exposées à la surface. La scène Three.js combine six séquences de huit jours avec six fonds Sentinel-2 et une topographie commune enrichie par des mesures locales.

[Plan détaillé et critères de validation](docs/plan-athabasca.md) · [Guide de l’observatoire](docs/observatoire.md) · [Blender sur Colab](https://colab.research.google.com/github/tofunori/athabasca-glacier-3d/blob/2eb62d6274250cdbec5608befd2850a75a4e8295/cloud/Athabasca.ipynb) · [Manifeste des archives](cloud/manifest.json)

![Survol du glacier Athabasca](docs/observatoire.jpg)

[Visibilité et fumée · courbes et photos](https://tofunori.github.io/athabasca-glacier-3d/visibilite.html) · [Comparaison RAQDPS et webcam](docs/visibilite.md)

## Prise en main

- **Récit · 50 s** suit le panache et les précipitations du 17 au 19 août 2023.
- **Analyse** synchronise les courbes et le bilan exploratoire à sept altitudes.
- **Optique · BioSNICAR** permet de comparer 60 scénarios de neige propre ou enrichie en carbone noir sous trois angles d’éclairage.
- **Terrain · 2018** associe huit photographies de la moraine à l’albédo journalier de la station. La date choisie ouvre la scène à 13 h.
- **Comparer** isole le dépôt, la neige récente ou la fumée. Une photo Skaping peut être affichée lorsque l’archive est accessible. La perspective reste approximative.
- **Vues et outils** regroupe les caméras et les réglages sur les écrans étroits.

## Sources et limites

Le relief Copernicus GLO-30 couvre 11 × 11 km en UTM 11N autour du glacier `RGI2000-v7.0-G-02-12982`. Une couronne élargit l’horizon à 35 km. Les dates, le calage de la webcam et les limites des données sont détaillés dans [Surfaces et atmosphère](docs/surfaces.md).

Les cinq épisodes de 2018, 2021 et 2023 utilisent les séries distribuées de RAQDPS / GEM-MACH FireWork − noFire, avec EC + POM + SOM. **Le 31 août 2023 est dominé par le dépôt humide** dans ce fichier horaire, avec 41,55 mg/m² sur 42,21 mg/m². Les différences avec les références saisonnières restent à rapprocher des fichiers d’origine. Pour Jasper 2024, le feu est illustratif. La prévision Open-Meteo n’apporte aucune donnée de dépôt.

## Productions du 17 décembre

La [vidéo de contrôle](https://github.com/tofunori/athabasca-glacier-3d/actions/runs/50095882512/artifacts/17137720575) dure 50 secondes à 12 images/s, en 960 × 540. La [scène Blender et l’image fixe UHD](https://github.com/tofunori/athabasca-glacier-3d/actions/runs/50097692358/artifacts/17135073982) sont issues du calcul Cycles sur processeur. Ces archives GitHub Actions nécessitent une connexion à GitHub et ont une durée de conservation limitée.

## Contrôles dans le nuage

Le [workflow GitHub Actions](.github/workflows/observatoire.yml) contrôle les empreintes, exécute les tests et compile l’application. Chrome vérifie ensuite les parcours et génère des captures. Le [carnet Blender](cloud/Athabasca.ipynb) produit une scène de contrôle et un rendu dans une session Colab hébergée.
