# Athabasca 3D · surfaces et atmosphère

Le réglage **Vues et outils** affiche la date du fond Sentinel-2 et la disponibilité des profils de terrain. Les données météo et les dépôts évoluent à l’heure. La texture reste fixe pendant chaque épisode. Le bouton **Comparer** conserve les minutes de la simulation et indique l’écart entre la photographie choisie et l’heure à l’écran.

## Le 17 août 2021 à 9 h 15

[Ouvrir le survol](https://tofunori.github.io/athabasca-glacier-3d/?episode=2021-08-12_19&t=129.25&view=flyover) · [Ouvrir la vue Bloc](https://tofunori.github.io/athabasca-glacier-3d/?episode=2021-08-12_19&t=129.25&view=block)

| Ancien rendu | Nouveau rendu |
| --- | --- |
| ![Bloc sous la brume](brume/live.webp) | ![Bloc avec brume de vallée](brume/newBlock.webp) |
| ![Survol sous la brume](brume/flyBefore.webp) | ![Survol avec nuages bas](brume/newFly.webp) |

La scène conserve 142 W/m² de rayonnement solaire incident et 75,21 mg/m² de dépôt cumulé. Dans le rectangle central de 230 × 90 pixels du rendu WebGL de 640 × 360 pixels, la différence entre les centiles 95 et 5 des niveaux de gris passe de 23 à 69 en vue Bloc et de 27 à 54 en survol. Cette mesure quantifie le contraste de l’image. Elle ne mesure ni l’albédo ni la visibilité atmosphérique. Les images ci-dessus sont compressées pour la consultation.

| 12 août 2021 à 14 h | 12 août 2021 à 13 h |
| --- | --- |
| [![Survol](brume/newClear.webp)](https://tofunori.github.io/athabasca-glacier-3d/?episode=2021-08-12_19&t=14&view=flyover) | ![Belvédère simulé](brume/newCamera.webp) |

Après compilation, [test_visibility.py](../cloud/test_visibility.py) vérifie les deux cadrages avec la texture chargée et contrôle que les nuages modifient encore l’image. [test_episodes.py](../cloud/test_episodes.py) vérifie le chargement des six dates de surface et le contraste aux 47 heures présentant un risque élevé de perte de relief selon le critère du script.

Le balayage à 320 × 180 pixels donne un écart minimal de 24 niveaux de gris. Les trois heures sous le seuil de contrôle de 25 sont les 11 h, 12 h et 21 h du 25 juillet 2024. Le test désactive alors uniquement le panache et exige que le contraste remonte. À midi, un deuxième rendu à 640 × 360 pixels donne 25 avec la fumée et 72 sans elle. Dans cet épisode, le panache de Jasper est illustratif. Son intensité ne constitue pas une observation de particules. Ces seuils servent à détecter une régression graphique dans la vue Bloc et ne remplacent pas une validation optique.

## Imagerie

| Épisode | Sentinel-2 L2A | Pixels signalés par la classification de scène |
| --- | --- | ---: |
| 21–28 août 2018 | 5 septembre 2018 | 6,40 % |
| 12–19 août 2021 | 12 août 2021 | 2,31 % |
| 11–18 juin 2023 | 6 juin 2023 | 0,83 % |
| 17–24 août 2023 | 20 août 2023 | 1,29 % |
| 26 août–2 septembre 2023 | 27 août 2023 | 0,15 % |
| 22–29 juillet 2024 | 20 juillet 2024 | 0,10 % |

Contient des données Copernicus Sentinel modifiées (2018, 2021, 2023 et 2024). Les identifiants complets et le calcul des textures sont dans [episodes.py](../cloud/episodes.py). Les données viennent de la [collection Sentinel-2 L2A d’Earth Search](https://earth-search.aws.element84.com/v1/collections/sentinel-2-l2a). Les chiffres de la dernière colonne combinent les classes SCL 0, 3, 8, 9 et 10 sur la fenêtre d’étude. Ils signalent les pixels sans données, les ombres nuageuses et les nuages possibles, y compris les cirrus. La fumée et les ombres de la prise de vue peuvent rester visibles.

La fenêtre de 11 km est centrée sur E 482 090 m et N 5 782 422 m en UTM 11N. Ce centre est estimé par mise en correspondance du relief distribué avec la tuile Copernicus GLO-30 N52 W118. Le rendu utilise les bandes visibles à 10 m. Le masque à 20 m combine le NDSI des bandes B03 et B11, une indication de végétation par NDVI et une sélection d’eau. Le canal vert de réflectance module l’apparence neige ou glace. La compression WebP et la correction des couleurs réservent ces produits à l’affichage. Les calculs de dépôt et les observations de terrain restent séparés. Pour une prévision ou en cas de chargement incomplet, l’application utilise le fond commun du 5 septembre 2024 et l’indique.

## Relief et formes glaciaires

[Armstrong et coll., Arctic Data Center, CC0](https://doi.org/10.18739/A23R0PV5K) fournissent les élévations de surface le long de 3 752 points de profils de 2019 et les azimuts de sept stations GPS de 2020. Le décalage médian brut des altitudes de ces profils par rapport au maillage de référence est d’environ −27 m. Les différences de date et de référence verticale empêchent d’attribuer directement cet écart à la fonte.

[Le calcul du relief](../cloud/survey.py) soustrait la tendance locale des écarts, limite le résidu à ±3,2 m et l’atténue jusqu’à zéro à 40 m des profils. Le pas du maillage passe localement d’environ 24,6 à 6,15 m. Les cellules éloignées des profils sont interpolées. Aucun MNT annuel à 6 m ne peut être déduit de ce maillage. La couverture canadienne HRDEM à 1 et 2 m testée dans cette fenêtre ne fournissait aucune altitude exploitable.

Les azimuts GPS sont interpolés par pondération inverse de la distance au carré avec régularisation. L’orientation extrapolée en dehors du réseau est indicative. Les fractures géométriques, les filets d’eau, les variations de rugosité et les débris sont synthétiques. Le mode d’analyse retire la déformation des fissures.

## Cadrage et visibilité

Le cadrage du belvédère utilise la silhouette des crêtes de la [photo du 12 août 2021 à 13 h en Alberta](https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield/2021/08/12/small/21-00.jpg). Sur le panorama de travail de 700 × 277 pixels, 29 points ont servi à l’ajustement et 10 ont été réservés. Les écarts verticaux absolus sur les points réservés sont de 2,43 pixels à la médiane et de 3,34 pixels au 95ᵉ centile. Ce contrôle porte sur la même ligne de crête. Le premier plan, la distorsion du panorama et la stabilité du montage à travers les années restent à valider. Le calcul est reproductible avec [horizon.py](../cloud/horizon.py). Pour comparer les images, conserver le relief à son échelle réelle.

La couche basse se calcule par intégration d’un champ de densité tridimensionnel le long de chaque rayon. La qualité détermine le nombre d’échantillons, de 5 à 14. Le soleil projette les ombres à travers le même champ. Le plafond est estimé à partir des nuages bas, de l’humidité et des précipitations. En altitude, la contribution des nuages est limitée pour que le terrain reste lisible. La brume de vallée et la fumée sont calculées séparément. Le mode Carte masque les nuages en volume et les particules. L’ensemble reste une reconstruction visuelle et demande des mesures de visibilité pour une validation quantitative.
