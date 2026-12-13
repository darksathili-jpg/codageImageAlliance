# La photographie numérique en seconde

[Ouvrir la mission](https://darksathili-jpg.github.io/codageImageAlliance/photographie/) · [Fiche élève au format PDF](https://darksathili-jpg.github.io/codageImageAlliance/photographie/fiche.pdf)

Cette séquence reprend le support « La photographie numérique » et les capacités du [programme de SNT](https://cache.media.education.gouv.fr/file/SP1-MEN-22-1-2019/08/5/spe641_annexe_1063085.pdf). Les numéros de pages renvoient à la version PDF de 11 pages du cours.

## Corrections et précisions

| Pages | Point à revoir | Formulation retenue |
| --- | --- | --- |
| 1 | Bit, octet et hexadécimal | Un bit représente un chiffre binaire. Une information peut tenir sur un seul bit. Un octet regroupe huit bits. L’hexadécimal est une notation commode, chaque chiffre représentant quatre bits. |
| 1 et 2 | Repères historiques | Pour la vue du Gras, vers 1826–1827, Niépce utilise du bitume de Judée. Le daguerréotype est présenté en 1839. Le prototype numérique de Sasson date de 1975. Le premier Mavica de 1981 enregistre un signal analogique. |
| 2 et 3 | Vision et réalité | La rétine traite des signaux et les transmet au cerveau par le nerf optique. Les objets immobiles restent perceptibles. Reconstruire des couleurs à partir des mesures est une opération courante de formation de l’image. |
| 3 et 4 | Photosite et pixel | Le motif de Bayer de quatre filtres se répète. En pleine définition, l’algorithme peut produire un pixel RVB par position. D’autres réglages regroupent les mesures ou réduisent la définition. |
| 4 | Mesure brute et luminance | Le code numérique dépend du signal reçu derrière un filtre. À lui seul, il ne mesure pas la luminance de la scène. Sur 12 bits, on peut représenter 4 096 valeurs de 0 à 4 095. |
| 5 et 6 | RAW et dématriçage | La compression, le contenu et les aperçus varient selon le format. L’export peut être un JPEG, un PNG ou un TIFF. Le voisinage de huit cases sert ici d’exemple pour une interpolation simple. |
| 7 à 9 | RawPy | Les indices du tableau sont dans l’ordre ligne, colonne. `raw_image_visible` fournit les valeurs brutes de la zone visible et `raw_pattern` les indices des filtres du motif. |
| 9 et 10 | Réglages | `use_auto_wb` active la balance automatique des blancs, `bright` ajuste la luminosité et `user_sat` fixe le niveau de blanc du signal brut. La saturation des couleurs fait l’objet d’un réglage séparé dans le laboratoire RVB. |
| 10 et 11 | EXIF et limites des déductions | Une métadonnée peut être absente, effacée ou modifiée. La focale seule ne permet pas d’établir qu’un zoom a été actionné. La présence d’une option RAW dépend du téléphone et de l’application. |

## Déroulement proposé

- **Séance 1, 50 minutes.** Prise de vue (15 min), capteur (15 min), dématriçage (20 min). Faire justifier les calculs avant de consulter chaque correction.
- **Séance 2, 50 minutes.** Traitement RVB et programmation (25 min), lecture des EXIF (15 min), quiz individuel (10 min). Le développement d’un DNG avec RawPy est un prolongement facultatif.
- **À recueillir.** Le carnet exporté en HTML, le script Python modifié et le fichier résultat. La progression valide les questions à choix multiple. Les justifications du carnet et le programme sont à relire séparément.

## Préparation des postes

Les activités interactives fonctionnent dans un navigateur moderne en ouvrant le site en ligne. Pour exécuter les scripts dans Thonny, installer Pillow et, pour le prolongement, rawpy. Enregistrer chaque script et son fichier source dans le même dossier accessible en écriture.

Les images sont des illustrations générées. Le DNG simule une mosaïque de Bayer à partir de l’illustration et le JPEG contient des EXIF fictifs. Aucun cliché personnel n’est nécessaire. Les saisies sont enregistrées localement dans le navigateur, sans synchronisation. Sur un poste partagé, exporter puis effacer les données du carnet en fin de séance.

## Références techniques

[Brevet de Bryce Bayer](https://patents.justia.com/patent/3971065) · [Paramètres RawPy](https://letmaik.github.io/rawpy/api/rawpy.Params.html) · [Pillow](https://pillow.readthedocs.io/en/stable/reference/Image.html) · [Champs EXIF](https://exiftool.org/TagNames/EXIF.html)
