"""Делает фон логотипа прозрачным, не меняя сам рисунок.

Исходный файл `design/logo-candidate-a.png` — флэт с фоном #FEFCF8.
Шапка и подвал сайта лежат на разных фонах (светлая карточка и графит),
поэтому логотипу нужен альфа-канал: белый прямоугольник на графите
выглядел бы как наклейка.

Алгоритм: заливка от всех четырёх углов с допуском по цвету помечает фон,
затем фон получает alpha=0, а граница — мягкий край в 1 px.

Запуск: python scripts/make-logo-master.py
"""

from __future__ import annotations

import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SRC = Path("design/logo-candidate-a.png")
DST = Path("design/logo-master.png")
TOLERANCE = 14
MARK = (255, 0, 255)


def main() -> int:
    if not SRC.exists():
        print(f"нет исходника: {SRC}")
        return 1

    image = Image.open(SRC).convert("RGBA")
    width, height = image.size
    rgb = image.convert("RGB")

    filled = rgb.copy()
    corners = [(0, 0), (width - 1, 0), (0, height - 1), (width - 1, height - 1)]
    for corner in corners:
        ImageDraw.floodfill(filled, corner, MARK, thresh=TOLERANCE)

    marked = np.array(filled)
    is_background = (marked[:, :, 0] == MARK[0]) & (marked[:, :, 1] == MARK[1]) & (marked[:, :, 2] == MARK[2])
    print(f"фон: {is_background.mean() * 100:.1f}% площади")

    alpha = np.where(is_background, 0, 255).astype(np.uint8)
    alpha_image = Image.fromarray(alpha, mode="L").filter(ImageFilter.GaussianBlur(radius=0.6))

    result = image.copy()
    result.putalpha(alpha_image)
    result.save(DST)

    out = Image.open(DST)
    print(f"готово: {DST} ({out.size[0]}×{out.size[1]}, режим {out.mode})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
