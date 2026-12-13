"""Activité 4. Place mission.jpg à côté de ce script. Installe Pillow."""
from pathlib import Path
from PIL import Image

dossier = Path(__file__).resolve().parent
image = Image.open(dossier / "mission.jpg").convert("RGB")
largeur, hauteur = image.size
for y in range(hauteur):
    for x in range(largeur):
        r, v, b = image.getpixel((x, y))
        # Remplace les trois valeurs de sortie pour obtenir le négatif.
        sortie = (r, v, b)
        image.putpixel((x, y), sortie)
image.save(dossier / "resultat.png")
