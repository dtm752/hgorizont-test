"""Собирает контрольный лист из скачанных фото, чтобы выбрать нужные глазами.

Запуск: python scripts/contact-sheet.py <каталог> <выходной файл> [колонки]
Печатает соответствие номеров и файлов.
"""

from __future__ import annotations

import hashlib
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

CELL_W = 380
CELL_H = 300
COLS = 4
PAD = 8


def unique_files(directory: Path) -> list[Path]:
    seen: set[str] = set()
    files: list[Path] = []
    for path in sorted(directory.glob("*.jpg")):
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        if digest in seen:
            continue
        seen.add(digest)
        files.append(path)
    return files


def main() -> None:
    directory = Path(sys.argv[1])
    out = Path(sys.argv[2])
    cols = int(sys.argv[3]) if len(sys.argv) > 3 else COLS

    files = unique_files(directory)
    rows = (len(files) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (CELL_W + PAD), rows * (CELL_H + PAD)), (24, 24, 26))
    draw = ImageDraw.Draw(sheet)
    font = ImageFont.load_default(size=26)

    for index, path in enumerate(files, start=1):
        with Image.open(path) as image:
            image = image.convert("RGB")
            image.thumbnail((CELL_W, CELL_H - 30))
            col = (index - 1) % cols
            row = (index - 1) // cols
            x = col * (CELL_W + PAD) + PAD // 2
            y = row * (CELL_H + PAD) + PAD // 2
            sheet.paste(image, (x, y + 28))
            draw.text((x + 4, y + 2), f"{index:02d}  {image.width}x{image.height}", fill=(255, 220, 120), font=font)
        print(f"{index:02d}  {path.name}  {path.stat().st_size // 1024} KB")

    sheet.save(out, quality=88)
    print(f"лист: {out}  ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    main()
