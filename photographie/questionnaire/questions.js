const sections = [
  {
    "slug": "prise",
    "title": "Prise de vue",
    "goal": "Deux vaisseaux passent devant OR-7. Comment les photographier en limitant le flou ?",
    "tip": "Dans « Figer le mouvement », garde f/4 et ISO 200. Pour chaque essai, compare ton résultat à 1/500 s.",
    "qs": [
      {
        "n": 1,
        "prompt": "Observe le schéma de l’objectif. Quelle est la position de l’image de la flèche sur le capteur ? Quel est le rôle de la mise au point ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 2,
        "prompt": "Déplace le curseur. Note la quantité de lumière reçue et le risque de flou de mouvement par rapport à la référence.",
        "lines": 0,
        "cols": [
          "Temps de pose",
          "Lumière reçue",
          "Risque de flou"
        ],
        "rows": [
          "1/250 s",
          "1/1 000 s"
        ]
      },
      {
        "n": 3,
        "prompt": "Parmi ces deux durées, laquelle choisirais-tu pour figer un vaisseau rapide ? Explique ce qui se passe pendant la pose.",
        "lines": 2,
        "cols": null,
        "rows": null
      },
      {
        "n": 4,
        "prompt": "Tu passes de 1/500 s à 1/1 000 s. Pour retrouver à peu près la même exposition, faut-il ouvrir à f/2,8 ou rester à f/4 ? Augmenter les ISO aurait-il le même effet sur le nombre de photons captés ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 5,
        "prompt": "Le ciel est très clair et le canyon très sombre. Comment le mode HDR peut-il conserver des détails dans les deux zones ? Que risque-t-on si un vaisseau bouge entre les prises ?",
        "lines": 3,
        "cols": null,
        "rows": null
      }
    ]
  },
  {
    "slug": "capteur",
    "title": "Le capteur",
    "goal": "Le capteur possède 4 000 × 3 000 photosites. Pourquoi la photo transmise peut-elle avoir moins de pixels ?",
    "tip": "Dans « Choisir la définition de sortie », règle d’abord la résolution sur 200 ppp. Écris les unités de tes résultats.",
    "qs": [
      {
        "n": 6,
        "prompt": "Explique avec tes mots ce qui distingue un photosite d’un pixel. Donne un exemple de traitement qui réduit le nombre de pixels de l’image finale.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 7,
        "prompt": "Que représente un bit ? Combien de bits contient un octet ? Pour une mesure codée sur 12 bits non signés, calcule le nombre de codes et la valeur maximale.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 8,
        "prompt": "Sélectionne successivement les deux définitions ci-dessous. Relève les résultats du simulateur à 200 ppp.",
        "lines": 0,
        "cols": [
          "Définition (px)",
          "Image (Mpx)",
          "RVB (Mo)",
          "Largeur (cm)"
        ],
        "rows": [
          "4 000 × 3 000",
          "2 000 × 1 500"
        ]
      },
      {
        "n": 9,
        "prompt": "Retrouve par le calcul la taille des données de la deuxième image en RVB 24 bits, avant compression. Explique pourquoi on divise par quatre le volume de la première image.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 10,
        "prompt": "Garde 2 000 × 1 500 pixels et passe de 200 à 400 ppp. Calcule la nouvelle largeur imprimée, puis vérifie-la à l’écran. Qu’est-ce qui ne change pas ?",
        "lines": 3,
        "cols": null,
        "rows": null
      }
    ]
  },
  {
    "slug": "bayer",
    "title": "Dématriçage",
    "goal": "Une seule mesure par photosite suffit-elle pour décrire la couleur complète d’un pixel ?",
    "tip": "Dans « Calculer le pixel central », clique sur « Rétablir les mesures ». Garde ces valeurs jusqu’à la question 14.",
    "qs": [
      {
        "n": 11,
        "prompt": "Observe un carré de 2 × 2 cases de la grille. Combien contient-il de filtres rouges, verts et bleus ? Pourquoi le vert est-il plus fréquent ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 12,
        "prompt": "Au centre de la grille, quelle composante est mesurée directement et que vaut-elle ? Explique le rôle du dématriçage pour les autres composantes.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 13,
        "prompt": "Refais les deux moyennes du simulateur. Écris les quatre valeurs utilisées dans chaque calcul, puis donne le triplet RVB central.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 14,
        "prompt": "Prévois le résultat si la case bleue en haut à gauche passe de 40 à 120. Fais la modification, puis explique l’écart entre le nouveau triplet et le précédent.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 15,
        "prompt": "Un camarade affirme que quatre photosites de Bayer produisent toujours un seul pixel. A-t-il raison ? Explique, puis indique ce que conserve un fichier RAW et cite un format d’export possible.",
        "lines": 4,
        "cols": null,
        "rows": null
      }
    ]
  },
  {
    "slug": "traitement",
    "title": "Traitement RVB",
    "goal": "La base demande un négatif de la scène. Vérifie ton algorithme sur un pixel avant de traiter toute l’image.",
    "tip": "Utilise « Réinitialiser » entre les essais. Le simulateur suffit pour répondre. Si Thonny et Pillow sont disponibles, teste aussi filtre.py avec mission.jpg.",
    "qs": [
      {
        "n": 16,
        "prompt": "Dans le laboratoire, mets la saturation à 0 % en gardant la luminosité à 100 % et la balance neutre. Que vois-tu ? Compare avec « Gris par moyenne ».",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 17,
        "prompt": "Compare une balance froide puis chaude. Quelles dominantes apparaissent ? Quel réglage utiliserais-tu pour rendre neutre une carte grise photographiée sous une lampe orangée ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 18,
        "prompt": "Dans « À toi de programmer le négatif », obtiens (55, 135, 195) à partir de (200, 120, 60). Recopie la ligne Python complète qui commence par sortie = et explique le nombre 255.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 19,
        "prompt": "Calcule le négatif du pixel (30, 100, 230). Applique à nouveau le même filtre à ton résultat. Explique ce que tu constates en l’absence de compression avec perte.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 20,
        "prompt": "Dans le script, à quoi servent les deux boucles for ? Écris les deux lignes Python qui remplacent la couleur de chaque pixel par un gris calculé avec la moyenne arrondie.",
        "lines": 4,
        "cols": null,
        "rows": null
      }
    ]
  },
  {
    "slug": "exif",
    "title": "Métadonnées et partage",
    "goal": "La photo est prête. Que peut apprendre une personne qui reçoit le fichier ?",
    "tip": "Ouvre « Inspecter le fichier de mission ». Utilise uniquement le JPEG fourni. Les données de cet exercice sont fictives.",
    "qs": [
      {
        "n": 21,
        "prompt": "Que sont les métadonnées EXIF ? Relève les informations de mission.jpg dans le tableau. Garde les unités utiles.",
        "lines": 0,
        "cols": [
          "Champ à examiner",
          "Valeur ou explication"
        ],
        "rows": [
          "Rôle des EXIF",
          "Marque et modèle",
          "Date et heure",
          "Définition",
          "Pose, ouverture et ISO",
          "Focale, flash et GPS"
        ]
      },
      {
        "n": 22,
        "prompt": "La focale indiquée permet-elle d’affirmer que le photographe a actionné un zoom ? Justifie ta réponse.",
        "lines": 2,
        "cols": null,
        "rows": null
      },
      {
        "n": 23,
        "prompt": "Télécharge le JPEG et crée une copie sans EXIF. Compare les images et, si possible, les propriétés des fichiers. Qu’est-ce qui disparaît ? Pourquoi les dimensions restent-elles lisibles ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 24,
        "prompt": "Pour envoyer une photo légère, puis pour conserver un schéma aux contours nets sans perte, quel format choisis-tu entre JPEG courant et PNG ? Justifie les deux choix.",
        "lines": 2,
        "cols": null,
        "rows": null
      },
      {
        "n": 25,
        "prompt": "Une photo sans GPS montre un élève devant le panneau de son lycée. Quels risques persistent ? Donne deux précautions concrètes avant toute diffusion.",
        "lines": 3,
        "cols": null,
        "rows": null
      }
    ]
  },
  {
    "slug": "quiz",
    "title": "Bilan de mission",
    "goal": "Une nouvelle image de 2 400 × 1 800 pixels doit rejoindre la base. Applique tes connaissances à cette situation.",
    "tip": "Réponds aux questions 26 à 29 avant de consulter la fiche mémo. Termine par le quiz du site, puis complète la question 30.",
    "qs": [
      {
        "n": 26,
        "prompt": "Remets les étapes suivantes dans un ordre possible pour un appareil de Bayer. A · encodage JPEG, B · capture de la lumière, C · dématriçage, D · numérisation du signal. Indique à quel moment on estime les couleurs manquantes.",
        "lines": 2,
        "cols": null,
        "rows": null
      },
      {
        "n": 27,
        "prompt": "Calcule le nombre total de pixels, puis le volume des données RVB sur 24 bits en Mo. La liaison accepte 10 Mo par fichier. Les seules données de pixels non compressées passent-elles ?",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 28,
        "prompt": "Propose deux solutions différentes pour respecter la limite de 10 Mo. Pour chacune, indique ce que l’on risque de perdre et ce qu’il faudra vérifier avant l’envoi.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 29,
        "prompt": "La base imprime l’image d’origine à 300 ppp. Calcule sa largeur et sa hauteur en centimètres. Montre au moins un calcul en utilisant 1 pouce = 2,54 cm.",
        "lines": 3,
        "cols": null,
        "rows": null
      },
      {
        "n": 30,
        "prompt": "Passe le quiz final. Indique ton score sur 10. Explique une erreur et sa correction avec tes mots. Si tu as tout juste, choisis une question et explique pourquoi une des autres réponses est fausse.",
        "lines": 4,
        "cols": null,
        "rows": null
      }
    ]
  }
];
