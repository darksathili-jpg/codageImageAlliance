'use strict';
const cours=[
{
 id:'prise',titre:'Prise de vue',desc:'Suis le trajet de la lumière et règle l’exposition.',duree:15,
 intro:'Les vaisseaux traversent le ciel à toute vitesse. Comment les photographier sans perdre les détails du paysage ?',
 texte:`<h3>De la scène au capteur</h3>
<p>La lumière émise ou réfléchie par la scène entre dans l’<strong>objectif</strong>. Ses lentilles forment une image sur le capteur. La mise au point ajuste la position de certains éléments de l’objectif pour rendre le sujet net.</p>
<p>L’<strong>exposition</strong> dépend de la lumière reçue par unité de surface pendant la pose. À scène identique, une plus grande ouverture (f/2,8 au lieu de f/4) ou une pose plus longue augmente cette exposition.</p>
<p>À ouverture et durée fixes, monter les <strong>ISO</strong> éclaircit en général le rendu sans capter plus de photons. Une prise de vue peu exposée peut présenter du bruit, un grain aléatoire particulièrement visible dans les ombres.</p>`,
 labo:`<h3>Figer le mouvement</h3><p>Le droïde reste fixe pendant le passage de deux vaisseaux. Garde f/4 et ISO 200. Compare 1/250 s et 1/1 000 s au réglage initial de 1/500 s.</p>
<div class="scene"><img src="assets/horizon.webp" alt="Deux vaisseaux traversent le ciel à gauche du droïde." id="exposure"></div>
<label for="speed">Temps de pose <output id="time"></output></label><input id="speed" type="range" min="0" max="4" value="2">
<div id="speedInfo" class="result" aria-live="polite"></div><small>Simulation de luminosité. Le flou est décrit dans le résultat. Les hautes lumières écrêtées perdent leurs détails.</small>`,
 suite:`<h3>Pourquoi l’image est-elle renversée ?</h3>
<p>Observe ces deux rayons issus du sommet de la flèche. Dans ce modèle de lentille mince, le rayon qui passe par le centre continue tout droit. Celui qui arrive parallèlement à l’axe est dévié. Ils se croisent sur le capteur, sous l’axe.</p>
<figure class="optique">
<svg role="img" aria-label="Schéma de lentille convergente. Les deux rayons partent du haut du sujet à gauche et se rejoignent sous l’axe sur le capteur à droite." viewBox="0 0 640 245">
<path stroke="currentColor" stroke-dasharray="6 6" opacity=".55" d="M22 124H617"/>
<path d="M315 30 Q282 124 315 218 Q348 124 315 30Z" fill="var(--cyan)" fill-opacity=".26" stroke="var(--cyan)" stroke-width="2"/>
<path d="M555 47V201" stroke="var(--muted)" stroke-width="8"/>
<path d="M75 64H315L555 184M75 64 555 184" stroke="var(--accent)" fill="none" stroke-width="2"/>
<path d="M75 124V64l-9 12m9-12 9 12M555 124V184l-9-12m9 12 9-12" fill="none" stroke="var(--cyan)" stroke-width="5"/>
<g fill="currentColor" text-anchor="middle" font-size="18"><text x="75" y="46">Objet</text><text x="315" y="21">Objectif</text><text x="555" y="30">Capteur</text><text x="526" y="226">Image renversée</text></g>
</svg></figure>
<h3>Quelles décisions prend l’appareil ?</h3><p>En mode automatique, le logiciel mesure la lumière dans l’image et choisit des réglages. L’autofocus peut comparer la netteté de plusieurs vues et retenir celle où les contours du sujet sont les plus marqués. La stabilisation compense les petites vibrations de l’appareil, sans immobiliser un sujet mobile.</p>
<p>En <strong>HDR</strong>, l’appareil peut aligner et combiner plusieurs prises, l’une préservant le ciel lumineux, l’autre les ombres. Un vaisseau qui se déplace entre deux prises peut alors apparaître dédoublé.</p>
<details><summary>Repères historiques et vision humaine</summary>
<p>Une chambre noire projette une image renversée à travers une petite ouverture. Vers 1826–1827, Niépce fixe une vue sur une plaque recouverte de bitume de Judée. Le daguerréotype est rendu public en 1839. En 1888, Kodak popularise un appareil à pellicule.</p>
<p>En 1969, Boyle et Smith inventent le CCD, un composant qui permettra de fabriquer des capteurs. En 1975, Steven Sasson réalise chez Kodak un prototype d’appareil numérique portable. Le premier Mavica de Sony (1981) enregistre encore un signal vidéo analogique. Les téléphones avec appareil photo se diffusent au début des années 2000.</p>
<p>L’œil forme une image sur la rétine. Ses photorécepteurs convertissent la lumière en signaux que les circuits rétiniens traitent. Le nerf optique les transmet au cerveau. Nous percevons aussi les objets immobiles. Les illusions d’optique montrent que le contexte influence ce que nous voyons.</p></details>`,
 question:'Tu passes de 1/500 s à 1/1 000 s. Que deviennent la lumière captée et le déplacement du vaisseau pendant la pose ? Comment compenser la perte de lumière ?',
 corrige:'La durée est divisée par deux. À scène et ouverture fixes, on capte deux fois moins de lumière. À vitesse constante, le vaisseau parcourt la moitié de la distance. Ouvrir de f/4 à f/2,8 compense approximativement la perte.',
 test:['Pour rendre net un sujet qui se déplace vite, quel réglage limite son flou de mouvement ?',['Allonger la pose','Raccourcir la pose','Augmenter la définition'],1,'Une pose courte limite le déplacement enregistré pendant l’exposition.']
},
{
 id:'capteur',titre:'Le capteur',desc:'Distingue les photosites des pixels de l’image.',duree:15,
 intro:'Le capteur du droïde compte 12 millions de photosites. Pourquoi peut-il transmettre une image de seulement 3 mégapixels ?',
 texte:`<h3>Mesurer puis coder</h3>
<p>Un <strong>photosite</strong> est une zone sensible du capteur. Une microlentille y dirige la lumière. Une photodiode convertit une partie des photons reçus en charges électriques. Un convertisseur analogique-numérique traduit le signal en nombre.</p>
<p>Un <strong>bit</strong> (de l’anglais <em>binary digit</em>) vaut 0 ou 1. Un octet regroupe 8 bits. Avec <em>n</em> bits, on distingue 2<sup>n</sup> codes. Sur 12 bits, on dispose donc de 4 096 codes, de 0 à 4 095. Sur 14 bits, il y en a 16 384.</p>
<p>Un <strong>pixel</strong> est un élément de l’image numérique. Sa couleur peut être décrite par trois valeurs, rouge, vert et bleu. Le logiciel peut recadrer, regrouper des mesures ou redimensionner l’image avant de l’enregistrer.</p>`,
 labo:`<h3>Choisir la définition de sortie</h3><p>Le capteur simulé possède 4 000 × 3 000 photosites. Change les dimensions de l’image, puis sa résolution d’impression. Observe ce qui reste constant.</p>
<label for="size">Définition de l’image</label><select id="size"><option value="4000">4 000 × 3 000 pixels</option><option value="2000">2 000 × 1 500 pixels</option><option value="1000">1 000 × 750 pixels</option></select>
<label for="ppi">Résolution d’impression <output id="density"></output></label><input id="ppi" type="range" min="50" max="400" step="10" value="200">
<div class="result" aria-live="polite" id="sizes"></div>
<small>Calcul en RVB sur 24 bits, hors compression, en-têtes et métadonnées. 1 Mo = 1 000 000 octets.</small>`,
 suite:`<h3>Des unités pour comparer</h3>
<p>La <strong>définition</strong> s’écrit largeur × hauteur en pixels. Le produit donne le nombre total de pixels. Un mégapixel (Mpx) correspond à un million de pixels. La <strong>résolution d’impression</strong> indique le nombre de pixels par pouce (ppp). Un pouce mesure 2,54 cm.</p>
<div class="formula">Largeur imprimée (cm) = largeur (px) ÷ résolution (ppp) × 2,54</div>
<p>En RVB sur 24 bits, chacune des trois composantes occupe 8 bits, soit 256 valeurs possibles de 0 à 255. Cela donne 256³ = <strong>16 777 216 triplets</strong>. Les pixels seuls occupent 3 octets chacun.</p>
<details><summary>Exemple à vérifier et lien avec le codage</summary><p>Une image de 800 × 400 pixels contient 320 000 pixels. À 200 ppp, elle mesure 10,16 × 5,08 cm. Ses composantes RVB sur 24 bits occupent 960 000 octets avant compression.</p><p><a href="../">Revoir le cours sur le codage des images</a></p></details>`,
 question:'Sur ce capteur de 12 millions de photosites, choisis 2 000 × 1 500 pixels. Calcule le nombre de pixels et le volume des données RVB sur 24 bits. Doubler les ppp change-t-il ce volume ?',
 corrige:'2 000 × 1 500 = 3 000 000 pixels, soit 3 Mpx. À 3 octets par pixel, on obtient 9 000 000 octets, soit 9 Mo. Doubler les ppp sans rééchantillonner divise les dimensions imprimées par deux, sans changer le nombre de pixels.',
 test:['On divise la largeur et la hauteur en pixels par deux. Par combien divise-t-on le nombre de pixels ?',['2','8','4'],2,'Chacune des deux dimensions est divisée par deux. Leur produit est divisé par quatre.']
},
{
 id:'bayer',titre:'Dématriçage',desc:'Reconstruis les couleurs à partir du motif de Bayer.',duree:20,
 intro:'Chaque photosite du capteur de Bayer fournit une seule mesure. Comment obtenir les trois composantes d’un pixel en couleur ?',
 texte:`<h3>Une mosaïque de filtres</h3>
<p>Dans une <strong>matrice de Bayer</strong>, un motif de 2 × 2 filtres colorés se répète. Il contient un rouge, deux verts et un bleu. Un filtre laisse passer principalement une partie du spectre. La mesure brute dépend donc à la fois de la lumière reçue et du filtre.</p>
<p>Notre vision est très sensible aux variations de lumière dans la région du vert. Des mesures plus nombreuses dans ce canal aident à restituer les détails. Il existe d’autres dispositions, comme la mosaïque X-Trans.</p>
<p>Le <strong>dématriçage</strong> estime les deux composantes manquantes à chaque position à partir des mesures voisines. Un motif de quatre photosites peut ainsi donner quatre pixels RVB en pleine définition. Les méthodes avancées tiennent compte de la direction des contours.</p>`,
 labo:`<h3>Calculer le pixel central</h3><p>Chaque case indique le filtre et la mesure, ici sur 8 bits. Modifie un voisin du centre rouge, puis observe le triplet reconstruit.</p>
<div id="grid" class="bayer"></div><div class="result" id="pixel" aria-live="polite"></div><button class="link" id="restore">Rétablir les mesures</button>`,
 suite:`<h3>Du RAW à une image visible</h3><p>Un fichier <strong>RAW</strong> conserve des données proches des mesures du capteur ainsi que des informations pour les interpréter. Il contient souvent un aperçu JPEG. Selon l’appareil, les données peuvent être compressées ou déjà partiellement traitées. Le développement peut produire un JPEG, un TIFF ou un PNG.</p>
<p>Après la capture, l’appareil numérise et corrige les mesures. Il peut ensuite effectuer le dématriçage, ajuster les couleurs et le contraste, puis encoder le fichier. La balance des blancs peut aussi être appliquée avant le dématriçage.</p>
<details><summary>Atelier Python facultatif · Développer un DNG avec RawPy</summary>
<p>Télécharge les deux fichiers dans un même dossier. Dans Thonny, choisis « Outils → Gérer les paquets » et installe <code>rawpy</code> et <code>Pillow</code>. Exécute le script puis compare <code>reference.png</code> et <code>automatique.png</code>.</p>
<div class="inline"><a class="secondary" href="assets/mission.dng" download>mission.dng · 3,1 Mo</a><a class="secondary" href="assets/developpement.py" download>developpement.py</a></div>
<p>Le DNG est une simulation de capteur de Bayer à partir de l’illustration. Les mesures occupent des mots de 16 bits, avec un niveau de blanc à 4 095. Les indices du tableau suivent l’ordre ligne, colonne, donc [y, x].</p>
<pre>with rawpy.imread("mission.dng") as raw:
    print(raw.raw_pattern)
    print(raw.raw_image_visible[100, 200])
    image = raw.postprocess(use_auto_wb=True)</pre>
<p><code>raw_pattern</code> décrit le motif par des indices liés à <code>color_desc</code>. <code>raw_image_visible</code> contient les mesures brutes de la zone visible. <code>postprocess</code> effectue le développement. <code>use_auto_wb</code> active la balance des blancs automatique. <code>bright</code> agit sur la luminosité. <code>user_sat</code> modifie le niveau de blanc du signal brut et ne règle pas la vivacité des couleurs.</p></details>`,
 question:'Avec les mesures initiales, calcule le vert et le bleu au centre. Quelle composante est mesurée directement et pourquoi les deux autres sont-elles des estimations ?',
 corrige:'Le filtre central est rouge, donc R = 200. Les verts donnent (100 + 120 + 140 + 120) ÷ 4 = 120. Les bleus donnent (40 + 60 + 80 + 60) ÷ 4 = 60. Les mesures vertes et bleues viennent de positions voisines. Leur moyenne peut manquer de précision près d’un bord.',
 test:['Quel est le rôle du dématriçage dans ce modèle ?',['Estimer les composantes manquantes','Compresser quatre mesures en un seul pixel','Mesurer la distance du sujet'],0,'À chaque position, on conserve une mesure et on estime les deux autres à partir du voisinage.']
},
{
 id:'traitement',titre:'Traitement RVB',desc:'Ajuste les couleurs et programme un filtre en Python.',duree:25,
 intro:'La base souhaite une version en négatif. Avant de modifier toute l’image, programme la transformation sur un pixel et vérifie ton résultat.',
 texte:`<h3>Trois nombres par pixel</h3><p>En synthèse additive, l’écran combine des lumières rouge, verte et bleue. Sur 8 bits par composante, (0, 0, 0) donne du noir et (255, 255, 255) du blanc. Quand les trois valeurs sont égales, on obtient une nuance de gris.</p>
<p>Le <strong>négatif</strong> remplace chaque valeur par son complément à 255. Ainsi, (200, 120, 60) devient (55, 135, 195). Un gris simple s’obtient en recopiant la moyenne arrondie des trois valeurs dans chaque composante.</p>
<p>La <strong>balance des blancs</strong> ajuste les composantes pour rendre neutre un objet gris sous un éclairage coloré. La saturation des couleurs décrit leur vivacité. La luminosité perçue dépend notamment de l’intensité des composantes.</p>`,
 labo:`<h3>Laboratoire de retouche</h3><canvas width="1100" height="400" id="photo" aria-label="Illustration du droïde après transformation"></canvas>
<label for="mode">Transformation</label><select id="mode"><option value="normal">Réglages manuels</option><option value="negative">Négatif</option><option value="gray">Gris par moyenne</option></select>
<div id="sliders"><label for="light">Luminosité <output id="lum"></output></label><input type="range" id="light" min="0" max="200" value="100">
<label for="sat">Saturation <output id="vivid"></output></label><input type="range" id="sat" min="0" max="200" value="100">
<label for="wb">Balance simplifiée <output id="temp"></output></label><input type="range" id="wb" min="-50" max="50" value="0"></div>
<div class="inline"><button class="secondary" id="resetPic">Réinitialiser</button><button class="secondary" id="savePic">Exporter le PNG</button></div><small>Aperçu de 1 100 × 400 pixels. Les valeurs sont arrondies puis limitées entre 0 et 255.</small>`,
 suite:`<h3>À toi de programmer le négatif</h3>
<p>Complète le triplet de sortie en choisissant une expression pour chaque composante. Le simulateur teste tes choix sur le pixel (200, 120, 60).</p>
<div id="program"></div><div id="programResult" class="result" aria-live="polite"></div>
<h3>Appliquer le filtre à tous les pixels en Python</h3>
<ol><li>Télécharge le JPEG et le script dans un même dossier. Ouvre le script dans Thonny et installe Pillow via « Outils → Gérer les paquets » si nécessaire.</li><li>Remplace la ligne <code>sortie = (r, v, b)</code> par ta proposition. Exécute le script. Compare <code>resultat.png</code> au négatif du laboratoire.</li><li>Enregistre une copie du script et modifie-la pour produire une image en niveaux de gris.</li></ol>
<div class="inline"><a class="secondary" href="assets/filtre.py" download>Script Python</a><a class="secondary" href="assets/mission.jpg" download>Image mission.jpg</a></div>
<pre>for y in range(hauteur):
    for x in range(largeur):
        r, v, b = image.getpixel((x, y))
        sortie = (r, v, b)  # à modifier
        image.putpixel((x, y), sortie)</pre>
<details><summary>Correction Python et fonctionnement des réglages</summary><p>La boucle externe parcourt les lignes, la boucle interne les colonnes. Le pixel en haut à gauche est (0, 0). Pour le négatif, écris <code>sortie = (255-r, 255-v, 255-b)</code>. Pour le gris, utilise ces deux lignes dans la boucle interne.</p>
<pre>g = round((r + v + b) / 3)
sortie = (g, g, g)</pre>
<p>Dans le laboratoire, le réglage de balance multiplie le rouge et le bleu par des facteurs opposés autour de 1. La saturation règle l’écart à la moyenne des composantes, puis la luminosité multiplie chaque valeur. C’est un modèle simplifié appliqué à une image déjà développée.</p></details>`,
 question:'Donne la ligne Python du négatif et le résultat pour (30, 100, 230). Que se passe-t-il si on applique deux fois ce filtre, sans compression avec perte entre les deux ?',
 corrige:'sortie = (255-r, 255-v, 255-b) donne (225, 155, 25). On retrouve exactement les valeurs de départ car 255 − (255 − r) = r pour chaque composante.',
 test:['Que donne le gris par moyenne pour (30, 120, 210) ?',['(30, 120, 210)','(120, 120, 120)','(360, 360, 360)'],1,'La somme vaut 360 et la moyenne 120. On affecte 120 aux trois composantes.']
},
{
 id:'exif',titre:'Métadonnées',desc:'Analyse les données EXIF avant de partager une image.',duree:15,
 intro:'Avant d’envoyer une image, vérifie ce que le fichier révèle sur sa création. Une simple photo peut-elle donner ta position ?',
 texte:`<h3>Ce que contient le fichier</h3>
<p>Les <strong>métadonnées</strong> décrivent un fichier ou son contenu. Les champs <strong>EXIF</strong> d’une photo peuvent indiquer le modèle de l’appareil, la date, le temps de pose, l’ouverture, la sensibilité ISO, l’utilisation du flash ou des coordonnées GPS.</p>
<p>Ces champs sont facultatifs, modifiables et parfois supprimés par les plateformes. Une date peut provenir d’une horloge mal réglée. La focale seule ne permet pas de savoir si le photographe a actionné un zoom.</p>
<p>Une photo peut aussi contenir une vignette, une mention de droits ou des informations ajoutées par un logiciel. La définition du JPEG reste lisible dans son en-tête même si les champs EXIF ont été retirés.</p>`,
 labo:`<h3>Inspecter le fichier de mission</h3><p>Le lecteur extrait quelques champs du JPEG fourni. Il contient des données fictives ajoutées pour cet exercice.</p><div id="meta" aria-live="polite"></div>
<div class="inline"><a href="assets/mission.jpg" download class="secondary">Télécharger le JPEG</a><button type="button" class="secondary" id="noExif">Créer une copie sans EXIF</button></div><small id="metaHint">Compare les propriétés du fichier original et de la copie dans ton explorateur de fichiers ou dans darktable.</small>`,
 suite:`<h3>Choisir le fichier à transmettre</h3><p>Le <strong>JPEG courant</strong> compresse avec perte. Il est pratique pour diffuser des photos, mais un réglage trop fort peut rendre visibles des blocs et des halos. Le <strong>PNG</strong> compresse sans perte les valeurs enregistrées. Il convient bien aux schémas. Convertir un JPEG en PNG ne rétablit pas les détails déjà perdus.</p>
<p>Pour retravailler une photo, conserve si possible le RAW et sauvegarde tes fichiers sur des supports distincts. Sur certains téléphones, le mode « Pro » propose une option RAW ou DNG. Sa disponibilité dépend de l’appareil et de l’application.</p>
<h3>Avant de publier</h3><ul><li>Vérifie les autorisations de diffusion et l’accord des personnes reconnaissables. Pour un mineur, vérifie aussi l’autorisation des représentants légaux.</li><li>Inspecte les métadonnées et retire les informations sensibles de la copie partagée. Regarde aussi les indices visibles, comme un nom ou une adresse.</li><li>Choisis les destinataires. Une copie peut circuler après la suppression du message original. Face à une image étonnante, cherche la source et le contexte.</li></ul>`,
 question:'Relève le modèle, la date, les dimensions, le temps de pose et l’état du flash dans mission.jpg. Peut-on prouver que le photographe a zoomé ? Donne deux précautions avant publication.',
 corrige:'Alliance OR-7, 18 mars 2026 à 18 h 42 min 07 s, 2 079 × 756 pixels, 1/500 s, flash non déclenché. La focale de 35 mm ne suffit pas à prouver un zoom. Vérifie les autorisations et retire les informations de localisation de la copie.',
 test:['Une photo n’a pas de coordonnées GPS dans ses EXIF. Que peux-tu conclure ?',['Elle est forcément anonyme','Elle n’a jamais été géolocalisée','Le lieu peut encore être reconnaissable'],2,'Un panneau ou un bâtiment peut révéler le lieu même si les coordonnées ont été effacées.']
}];
const quiz=[
['Quel élément forme une image de la scène sur le capteur ?',['La carte mémoire','L’objectif','Le processeur'],1,'Les lentilles de l’objectif font converger la lumière sur le capteur.',0],
['Comment un appareil peut-il créer une photo HDR ?',['En combinant plusieurs expositions','En supprimant les EXIF','En ajoutant des pixels blancs'],0,'La fusion peut conserver des détails dans les ombres et dans les zones claires.',0],
['Combien de codes différents peut-on représenter sur 12 bits ?',['12','4 095','4 096'],2,'2¹² = 4 096. Le plus grand code non signé est 4 095 puisque l’on commence à zéro.',1],
['Quel volume occupent les pixels d’une image de 3 000 × 2 000 en RVB 24 bits avant compression ?',['6 Mo','18 Mo','144 Mo'],1,'6 millions de pixels × 3 octets par pixel = 18 millions d’octets.',1],
['Un capteur de 48 millions de photosites produit un fichier de 12 Mpx. Est-ce possible ?',['Oui, le logiciel peut regrouper des mesures','Non, les deux nombres sont toujours identiques','Oui, car le JPEG divise toujours la définition par quatre'],0,'Regrouper des mesures ou redimensionner l’image modifie la définition de sortie.',1],
['Dans un motif de Bayer classique de 2 × 2, combien de filtres sont verts ?',['Un','Deux','Quatre'],1,'Deux verts, un rouge et un bleu constituent le motif répété.',2],
['Dans quel ordre peut-on construire une image couleur à partir d’un capteur de Bayer ?',['JPEG → capture → dématriçage','Dématriçage → capture → JPEG','Capture → numérisation → dématriçage → JPEG'],2,'Les mesures sont numérisées avant de servir à la reconstruction des couleurs.',2],
['Quel est le négatif du pixel (10, 80, 255) ?',['(245, 175, 0)','(255, 80, 10)','(246, 176, 1)'],0,'On soustrait chaque composante à 255.',3],
['Une carte grise paraît orangée sous une lampe. Quel réglage permet de neutraliser cette dominante ?',['La définition','La compression','La balance des blancs'],2,'La balance des blancs modifie les gains relatifs des composantes.',3],
['Que faire avant de partager une photo prise devant chez toi ?',['Changer le nom du fichier suffit','Vérifier les EXIF, le contenu visible et les autorisations','Convertir en JPEG pour garantir l’anonymat'],1,'Ni le nom ni le format ne garantissent que les informations sensibles ont disparu.',4]
];
