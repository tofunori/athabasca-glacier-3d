# Athabasca 3D · Pourquoi la vallée blanchit

**17 août 2021, 9 h 15 · épisode du 12 au 19 août**  
[Version publique étudiée](https://tofunori.github.io/athabasca-glacier-3d/?v=43aae3d) · [Moteur de référence](https://github.com/tofunori/athabasca-glacier-3d/blob/8eee2979f2619d4193269d1ea0f2e6228fb5dedf/src/glacierScene.js#L663-L678) · [Prototype](../src/glacierScene.js) · [Test de rendu](../cloud/test_visibility.py)

La brume simulée efface les différences entre la glace, le rocher et l’eau. L’effet est particulièrement marqué quand la caméra recule. Les nuages accentuent ce voile. Enlever la neige fraîche laisse le problème presque intact.

| Vue | Version étudiée | Prototype avec météo active |
| --- | --- | --- |
| Bloc incliné, angle proche de la capture | ![Avant, bloc incliné](brume/angleBefore.webp) | ![Après, bloc incliné](brume/angleAfter.webp) |
| Survol | ![Avant, survol](brume/flyBefore.webp) | ![Après, survol](brume/flyAfter.webp) |
| Bloc 3D | ![Version publique](brume/live.webp) | ![Après, bloc](brume/fixed.webp) |
| Caméra approximative | ![Avant, caméra](brume/webBefore.webp) | ![Après, caméra](brume/webAfter.webp) |

Les images proviennent du moteur WebGL. Le premier angle est une reconstruction visuelle. Les autres utilisent les préréglages du site. Les comparaisons gardent la même caméra et la même heure sur chaque ligne.

## Le test qui distingue la neige de la brume

| Sans la neige fraîche simulée | Sans la brume de vallée |
| --- | --- |
| ![Sans neige récente](brume/dry.webp) | ![Sans brume, nuages toujours actifs](brume/nomist.webp) |

J’ai reproduit l’image de la version publique puis modifié une couche à la fois dans une copie instrumentée du même code. Les pixels de la vue Bloc 3D témoin sont identiques à ceux de la version publique à cette résolution. La neige déjà visible sur l’image satellitaire reste présente dans le test sans neige fraîche.

| Expérience en vue Bloc 3D | Niveaux de gris P5 à P95 | Écart | Détail horizontal moyen |
| --- | ---: | ---: | ---: |
| Version publique | 171 à 194 | 23 | 0,39 |
| Sans neige fraîche | 170 à 191 | 21 | 0,41 |
| Sans les rideaux de précipitations | 170 à 194 | 24 | 0,37 |
| Sans les nuages dessinés devant la caméra | 187 à 203 | 16 | 0,33 |
| Sans la brume de vallée | 76 à 174 | 98 | 1,81 |
| Sans brume, nuages de premier plan ni rideaux | 48 à 146 | 98 | 3,48 |
| Prototype avec tous les effets | 78 à 163 | **85** | **2,25** |

**Comment lire ces mesures**  
Sur les images PNG originales de 640 × 360 pixels, la fenêtre centrale va de x = 205 à 434 et y = 162 à 251 inclusivement. Elle évite le ciel et le socle dans le cadrage Bloc 3D. L’écart entre les 5ᵉ et 95ᵉ centiles mesure l’étendue des tons sur 255. Le détail horizontal mesure la différence absolue moyenne entre pixels voisins. Ces deux indicateurs incluent aussi les nuages et les particules. Les illustrations WebP servent à la lecture uniquement.

Dans cette zone de l’image publique, aucun pixel en niveaux de gris n’atteint 250. La surface paraît blanche parce que ses tons se resserrent autour d’un gris clair. Diminuer l’exposition assombrirait simultanément la vallée et le voile. Pour vérifier que le contraste retrouvé suit bien le terrain, j’ai aussi comparé les pixels à la vue sans les trois couches atmosphériques de premier plan. La corrélation de Pearson passe de 0,045 à 0,939. Ce contrôle interne mesure la ressemblance avec le terrain rendu par le moteur.

## Origine du défaut

À 9 h 15, l’interpolation horaire donne 96,5 % d’humidité relative, 99 % de couverture nuageuse basse et 0,413 mm/h de précipitations. La limite d’enneigement du scénario se situe à 2 314 m et la transition pluie-neige autour de 2 389 m. Le terrain descend à 1 867 m. Le moteur applique bien une transition progressive et tient compte de la pente. Une partie du haut du bassin peut légitimement blanchir.

1. [Le calcul de brume](https://github.com/tofunori/athabasca-glacier-3d/blob/8eee2979f2619d4193269d1ea0f2e6228fb5dedf/src/glacierScene.js#L2656) combine humidité, nuages bas et précipitations. Il vaut 0,305 dans cette scène. Aucune observation directe de visibilité ne contraint cette valeur.
2. Le moteur échantillonne huit points entre la caméra et le sol, puis multiplie la densité moyenne par la longueur du trajet. En vue Bloc, la caméra se trouve à environ 16 km de sa cible dans la scène. Un terme renforce la densité avec l’altitude absolue. Une fois la lumière du terrain très atténuée, des couleurs différentes convergent vers le même gris bleu.
3. Des groupes de nuages semi-transparents et des rideaux de précipitations s’ajoutent à ce mélange. En retirant seulement les nuages de premier plan, on perd même leurs variations de luminosité. La vallée reste masquée.
4. Le socle très sombre provient d’un [matériau distinct](https://github.com/tofunori/athabasca-glacier-3d/blob/8eee2979f2619d4193269d1ea0f2e6228fb5dedf/src/glacierScene.js#L1090). Le contraste avec les flancs noirs accentue l’impression de blancheur.

Sur les 1 152 heures des six épisodes, **109** atteignent un indice de brume de 0,25 ou plus, dont **47** avec un rayonnement solaire incident d’au moins 20 W/m². Juin 2023 en regroupe 50, dont 24 au-dessus de ce seuil solaire. Ces seuils servent à choisir des cas difficiles à tester. Les 109 heures ne sont pas un décompte des images défectueuses.

## Ce que change le prototype

La brume suit davantage la hauteur au-dessus du relief. Le calcul corrige la distance verticale pour l’exagération du terrain et emploie des rayons parallèles en mode Carte. Un plafond progressif limite l’épaisseur optique de la brume estimée, avec une limite de 0,10 en vue éloignée et de 0,85 en immersion. La caméra passe en douceur entre les deux régimes. Les nuages proches de l’écran deviennent moins opaques en vue d’ensemble quand la brume est déjà dense.

Ces valeurs sont des choix visuels. Elles peuvent laisser trop de relief visible pendant un véritable brouillard dense. Le prototype ne change ni les séries météo, ni la neige au sol, ni le calcul des dépôts ou de la fumée. Si une visibilité mesurée devient disponible, elle devrait commander l’atténuation dans la vue d’observation.

| Contrôle complémentaire | Résultat |
| --- | --- |
| Survol, même heure | Écart de 27 à 69. La langue glaciaire redevient visible. |
| Vue inclinée, même heure | Écart de 26 à 93. Les flancs du bloc restent noirs. |
| Carte, même heure | Écart de 18 à 51. Des arcs nuageux subsistent hors du terrain. |
| Bloc, 17 août 2021 à 8 h | Écart de 35 à 68. |
| Bloc, 18 août 2023 à 13 h, 2,75 mm/h | Écart de 69 à 41, détail horizontal de 0,56 à 1,58. Les grandes masses nuageuses dominaient le contraste initial. Ce cas mérite une comparaison photographique. |
| 12 et 14 août 2021 à 14 h, ciel clair puis fumée | Images respectivement identiques pixel par pixel avant et après, sur les deux scènes testées. |

## À quoi ressemble réellement la vallée

Les archives de [9 h](https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield/2021/08/17/small/17-00.jpg) et de [10 h](https://skaping.s3.gra.io.cloud.ovh.net/pursuit/columbia_icefield/2021/08/17/small/18-00.jpg) montrent des nuages qui coupent les versants. La route, les moraines, les zones végétalisées et le front du glacier restent visibles. La langue se situe à droite du panorama. Le prototype garde une dominante bleue, simplifie le premier plan et centre davantage le glacier.

À 9 h 15, l’application sélectionne l’archive de 9 h. Le [calcul actuel de l’écart](https://github.com/tofunori/athabasca-glacier-3d/blob/8eee2979f2619d4193269d1ea0f2e6228fb5dedf/src/main.js#L959-L969) utilise l’heure arrondie de la ligne météo. Il peut afficher 0 min au lieu de −15 min. La photographie fournit un repère qualitatif. Les cadrages diffèrent et aucune observation exacte de 9 h 15 n’a été utilisée.

## Priorités pour le photoréalisme

| Ordre | Travail proposé | Vérification |
| --- | --- | --- |
| 1 · Visibilité | Conserver la protection du mode Bloc. En immersion, séparer brouillard de vallée, plafond nuageux et fumée. Utiliser la visibilité et la base nuageuse lorsqu’elles existent. Identifier les estimations dans l’interface. | Rejouer les 47 heures repérées avec lumière, comparer crêtes, front et fond de vallée. Inclure des cas où la visibilité doit réellement tomber. |
| 2 · Caméra | Corriger l’heure de comparaison, puis caler position, orientation, focale, distorsion et projection du panorama sur des repères rocheux stables. Éviter de caler la caméra sur un front mobile. | Mesurer l’erreur de reprojection sur des repères réservés et publier la médiane et le 95ᵉ centile en pixels à résolution connue. |
| 3 · Relief daté | La scène utilise une texture Sentinel-2 du 5 septembre 2024 pour cet épisode de 2021. Le modèle de 448 points sur 11 km espace ses sommets d’environ 24,6 m. Chercher une topographie et une orthophoto datées pour le front et les moraines. Conserver la date des données de secours. | Superposer front, rives, affleurements et crêtes à une référence indépendante de l’épisode. Ne pas interpréter un rééchantillonnage comme un gain de résolution réelle. |
| 4 · Glace et neige | Remplacer l’orientation fixe des fissures par un champ local d’écoulement et de déformation. Distinguer glace humide, glace sale, neige récente, névé et débris. Réserver le relief géométrique aux fractures visibles et filtrer les autres à distance. | Inspecter les vues au sol et en déplacement. Vérifier que les motifs suivent les courbes du glacier, ne scintillent pas et ne se répètent pas sur la roche. |
| 5 · Nuages et éclairage | Employer le même champ de densité pour la masse nuageuse et ses ombres. Évaluer une intégration volumique à résolution réduite, avec reconstruction temporelle. Réduire les points blancs de neige lointaine et masquer les débordements hors carte. | Comparer la forme des trouées, le mouvement des ombres et la stabilité en rotation. Tester la continuité lors d’un saut horaire. |
| 6 · Premier plan et validation | Rendre les moraines moins bleues, distinguer végétation, sédiments et eau, conserver le socle pour les vues pédagogiques. Comparer séparément les couleurs de la photo et l’albédo scientifique. | Réserver plusieurs dates par régime météo à la validation. Mesurer le temps de rendu GPU et le 95ᵉ centile sur plusieurs résolutions avant d’activer les effets coûteux. |

## Reproductibilité

Le contrôle a utilisé Chromium sans interface et SwiftShader dans le cloud, en mode studio à temps fixé, à 640 × 360. Les mesures n’évaluent ni la fréquence d’images sur GPU physique, ni la stabilité d’un film 4K, ni la précision radiométrique. Le test suivant contrôle la lisibilité du bloc et du survol et vérifie que l’option Nuages a toujours un effet. Il nécessite Chromium Playwright et Pillow dans le serveur de calcul.

```sh
npm run build
npm test
python cloud/test_visibility.py
```
