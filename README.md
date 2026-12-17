# Athabasca 3D · observatoire glaciaire

Explorer le glacier Athabasca dans le champ de glace Columbia, suivre un épisode de fumée et distinguer le dépôt cumulé des particules encore exposées à la surface. La scène Three.js combine six séquences de huit jours avec une topographie et une image satellite communes.

[Guide de l’observatoire](docs/observatoire.md) · [Blender sur Colab](https://colab.research.google.com/github/tofunori/athabasca-glacier-3d/blob/739b550e0e2d98ef4aae66ec28fe9248fcfb6d2b/cloud/Athabasca.ipynb) · [Manifeste des archives](cloud/manifest.json)

![Survol du glacier Athabasca](docs/observatoire.jpg)

## Prise en main

- **Récit · 50 s** suit le panache et les précipitations du 17 au 19 août 2023.
- **Analyse** synchronise les courbes et le bilan exploratoire à sept altitudes.
- **Comparer** isole le dépôt, la neige récente ou la fumée. Une photo Skaping peut être affichée lorsque l’archive est accessible. La perspective reste approximative.
- **Vues et outils** regroupe les caméras et les réglages sur les écrans étroits.

## Sources et limites

Le relief Copernicus GLO-30 couvre 11 × 11 km en UTM 11N autour du glacier `RGI2000-v7.0-G-02-12982`. Une couronne élargit l’horizon à 35 km. La texture Sentinel-2 L2A `S2B_11UMT_20240905_0_L2A` date du 5 septembre 2024.

Les cinq épisodes de 2018, 2021 et 2023 utilisent les séries distribuées de RAQDPS / GEM-MACH FireWork − noFire, avec EC + POM + SOM. **Le 31 août 2023 est dominé par le dépôt humide** dans ce fichier horaire, avec 41,55 mg/m² sur 42,21 mg/m². Les différences avec les références saisonnières restent à rapprocher des fichiers d’origine. Pour Jasper 2024, le feu est illustratif. La prévision Open-Meteo n’apporte aucune donnée de dépôt.

## Contrôles dans le nuage

Le [workflow GitHub Actions](.github/workflows/observatoire.yml) contrôle les empreintes, exécute les tests et compile l’application. Chrome vérifie ensuite les parcours et génère des captures. Le [carnet Blender](cloud/Athabasca.ipynb) produit une scène de contrôle et un rendu dans une session Colab hébergée.
