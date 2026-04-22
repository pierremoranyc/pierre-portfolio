from pathlib import Path
import math
import re

from PIL import Image


SOURCE_DIR = Path("/Users/pierremora/Downloads")
OUTPUT_DIR = Path("public/logos")
WHITE = (248, 251, 255)


def save_mono(name: str, destination: str, bg=None, white_bg: bool = False) -> None:
    image = Image.open(SOURCE_DIR / name).convert("RGBA")
    pixels = image.load()
    width, height = image.size
    background = bg if bg else pixels[0, 0][:3]

    for y in range(height):
        for x in range(width):
            red, green, blue, alpha = pixels[x, y]
            if alpha == 0:
                continue

            distance = math.sqrt(
                (red - background[0]) ** 2
                + (green - background[1]) ** 2
                + (blue - background[2]) ** 2
            )
            remove_pixel = (
                red > 238 and green > 238 and blue > 238
                if white_bg
                else distance < 34
            )

            if remove_pixel:
                pixels[x, y] = (255, 255, 255, 0)
            else:
                strength = max(red, green, blue) / 255
                adjusted_alpha = max(70, min(255, int(alpha * (0.72 + 0.28 * strength))))
                pixels[x, y] = (*WHITE, adjusted_alpha)

    bounds = image.getbbox()
    if bounds:
        image = image.crop(bounds)

    image.save(OUTPUT_DIR / destination)


def save_latam_svg() -> None:
    svg = (SOURCE_DIR / "Latam-logo_-v_(Indigo).svg").read_text()
    svg = re.sub(r'fill="#[0-9A-Fa-f]{6}"', 'fill="#f8fbff"', svg)
    (OUTPUT_DIR / "latam-mono.svg").write_text(svg)


def main() -> None:
    OUTPUT_DIR.mkdir(exist_ok=True)
    save_mono("aws.png", "aws-mono.png", bg=(34, 48, 64))
    save_mono("dl_logo.png", "deeplearning-mono.png", white_bg=True)
    save_mono("logo-seearth.png", "seearth-mono.png", bg=(0, 0, 0))
    save_mono("Northeastern-University-Logo.png", "northeastern-mono.png", bg=(71, 112, 76))
    save_mono("coinbase.png", "coinbase-mono.png", bg=(255, 255, 255), white_bg=True)
    save_mono("instacart.png", "instacart-mono.png", bg=(0, 60, 33))
    save_mono("Nasa_worm_600_mea_740x.png", "nasa-mono.png", bg=(255, 255, 255), white_bg=True)
    save_latam_svg()


if __name__ == "__main__":
    main()
