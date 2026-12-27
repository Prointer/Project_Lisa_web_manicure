"""Готує фото для галереї.

1. Поклади оригінали в gallery-originals/manicure, /pedicure або /gel.
2. Запусти: python scripts/prepare_gallery.py   (потрібен Pillow)

Готові файли з'являться в src/gallery. Метадані (зокрема місце зйомки) прибираються.
Щоб прибрати фото із сайту, видали його файли _360 і _720 з src/gallery.
"""
import re
import sys
from pathlib import Path

from PIL import Image, ImageOps

sys.stdout.reconfigure(encoding="utf-8")  # українські повідомлення в консолі Windows

ROOT = Path(__file__).resolve().parent.parent
CATEGORIES = ("manicure", "pedicure", "gel")
WIDTHS = (360, 720)

done = 0
problems = []
for category in CATEGORIES:
    source = ROOT / "gallery-originals" / category
    source.mkdir(parents=True, exist_ok=True)
    target = ROOT / "src" / "gallery" / category
    names = set()
    for path in sorted(p for p in source.iterdir() if p.is_file()):
        name = re.sub(r"[^a-z0-9]+", "-", path.stem.lower()).strip("-") or "photo"
        if name in names:
            problems.append(f"{category}/{path.name}: така назва вже є, перейменуй файл")
            continue
        try:
            with Image.open(path) as original:
                image = ImageOps.exif_transpose(original).convert("RGB")
        except OSError:
            problems.append(f"{category}/{path.name}: не вдалося відкрити (HEIC збережи як JPG)")
            continue
        names.add(name)
        if image.width < WIDTHS[-1]:
            problems.append(f"{category}/{path.name}: лише {image.width} px завширшки, може бути нечітким")
        target.mkdir(parents=True, exist_ok=True)
        for width in WIDTHS:
            copy = ImageOps.contain(image, (width, width * 3))
            copy.save(target / f"{name}_{width}.webp", quality=78, method=6)
        done += 1

print(f"Готово фото: {done}")
for problem in problems:
    print("Увага:", problem)
sys.exit(1 if problems else 0)
