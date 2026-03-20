from __future__ import annotations

from pathlib import Path
from typing import Iterable

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
PNG_DIR = ROOT / "src" / "assets" / "animal-portraits-transparent"
WEBP_DIR = ROOT / "src" / "assets" / "animal-portraits-webp"


def neighbors(x: int, y: int, width: int, height: int) -> Iterable[tuple[int, int]]:
    for nx, ny in (
        (x - 1, y),
        (x + 1, y),
        (x, y - 1),
        (x, y + 1),
        (x - 1, y - 1),
        (x + 1, y - 1),
        (x - 1, y + 1),
        (x + 1, y + 1),
    ):
        if 0 <= nx < width and 0 <= ny < height:
            yield nx, ny


def refine_edges(image: Image.Image) -> Image.Image:
    source = image.convert("RGBA")
    width, height = source.size
    src = source.load()
    result = source.copy()
    dst = result.load()

    for x in range(width):
        for y in range(height):
            r, g, b, a = src[x, y]
            if a == 0:
                continue

            nearby = [src[nx, ny] for nx, ny in neighbors(x, y, width, height)]
            transparent_neighbors = [pixel for pixel in nearby if pixel[3] == 0]
            solid_neighbors = [pixel for pixel in nearby if pixel[3] > 0]
            if not transparent_neighbors or not solid_neighbors:
                continue

            brightness = r + g + b
            spread = max(r, g, b) - min(r, g, b)
            avg_r = sum(pixel[0] for pixel in solid_neighbors) / len(solid_neighbors)
            avg_g = sum(pixel[1] for pixel in solid_neighbors) / len(solid_neighbors)
            avg_b = sum(pixel[2] for pixel in solid_neighbors) / len(solid_neighbors)

            if brightness >= 700 and spread <= 42:
                fade = 0.42 if brightness >= 740 else 0.58
                dst[x, y] = (
                    int((r * 0.45) + (avg_r * 0.55)),
                    int((g * 0.45) + (avg_g * 0.55)),
                    int((b * 0.45) + (avg_b * 0.55)),
                    int(a * fade),
                )
                continue

            if brightness >= 645 and spread <= 58:
                dst[x, y] = (
                    int((r * 0.6) + (avg_r * 0.4)),
                    int((g * 0.6) + (avg_g * 0.4)),
                    int((b * 0.6) + (avg_b * 0.4)),
                    int(a * 0.82),
                )

    return result


def main() -> None:
    WEBP_DIR.mkdir(parents=True, exist_ok=True)

    for path in sorted(PNG_DIR.glob("*.png")):
        refined = refine_edges(Image.open(path))
        refined.save(path)
        refined.save(
            WEBP_DIR / f"{path.stem}.webp",
            format="WEBP",
            lossless=True,
            method=6,
            exact=True,
        )
        print(f"refined {path.name} and exported {path.stem}.webp")


if __name__ == "__main__":
    main()
