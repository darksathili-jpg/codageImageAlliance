"""Prolongement. Installer rawpy et Pillow. Placer mission.dng à côté du script."""
from pathlib import Path
import rawpy
from PIL import Image

dossier = Path(__file__).resolve().parent
with rawpy.imread(str(dossier / "mission.dng")) as raw:
    print("Ordre des couleurs", raw.color_desc)
    print("Motif", raw.raw_pattern)
    print("Dimensions (hauteur, largeur)", raw.raw_image_visible.shape)
    print("Mesure brute en y=100, x=200", raw.raw_image_visible[100, 200])
    print("Niveau de blanc", raw.white_level)
    for nom, auto in [("reference", False), ("automatique", True)]:
        image = raw.postprocess(use_camera_wb=not auto, use_auto_wb=auto,
                                no_auto_bright=True, bright=1.0, output_bps=8)
        Image.fromarray(image).save(dossier / (nom + ".png"))
