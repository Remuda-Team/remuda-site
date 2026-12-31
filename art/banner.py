"""Makes art/twitter-banner.png, 1500 by 500, from the pictures in public/art. Needs Pillow."""
from pathlib import Path

from PIL import Image

HERE = Path(__file__).parent
ART = HERE.parent / "public" / "art"
WIDTH, HEIGHT = 2688, 896
# The land is raised this much, so the ridge and its trees fit in the short picture.
RAISE = 150


def picture(name):
    return Image.open(ART / f"{name}.webp").convert("RGBA")


scene = picture("sky-2688").crop((0, 60, WIDTH, 60 + HEIGHT))
for name in ("far", "mid", "near"):
    scene.alpha_composite(picture(f"{name}-2688").crop((0, RAISE, WIDTH, RAISE + HEIGHT)))
# Centred, and clear of the bottom left corner, which the profile picture covers.
logo = picture("logo-1800")
logo = logo.resize((1240, round(logo.height * 1240 / logo.width)), Image.LANCZOS)
scene.alpha_composite(logo, ((WIDTH - logo.width) // 2, 150))
scene.resize((1500, 500), Image.LANCZOS).convert("RGB").save(HERE / "twitter-banner.png", optimize=True)
