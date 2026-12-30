"""Remakes public/art from the originals beside this file. Needs Pillow, NumPy and OpenCV."""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

HERE = Path(__file__).parent
OUT = HERE.parent / "public" / "art"
WIDTH, HEIGHT = 2688, 1512
INK = (18, 18, 17)

# name: file, darkest and lightest grey, contrast curve, blur, WebP quality, where phones look (0 left, 1 right)
# The camera is focused on the ridge and the logo: the blur is a radius in pixels at full width.
LAYERS = {
    "sky": ("sky.jpg", 58, 186, 1.0, 5.0, 68, 0.50),
    "far": ("far.png", 52, 150, 1.0, 2.5, 74, 0.68),
    "mid": ("mid.png", 16, 118, 1.1, 0, 74, 0.50),
    "near": ("near.png", 6, 74, 1.25, 3.5, 72, 0.42),
}


def grey(path, low, high, curve, blur):
    image = cv2.imread(str(path), cv2.IMREAD_UNCHANGED)
    size = (WIDTH, HEIGHT)
    alpha = None
    if image.shape[2] == 4:
        # Premultiply, so colour hidden under transparent pixels cannot fringe the edges.
        cover = image[..., 3:] / 255.0
        colour = cv2.resize((image[..., :3] * cover).astype(np.float32), size, interpolation=cv2.INTER_AREA)
        alpha = cv2.resize(image[..., 3], size, interpolation=cv2.INTER_AREA)
        colour = np.clip(colour / np.maximum(alpha[..., None] / 255.0, 0.004), 0, 255)
    else:
        colour = cv2.resize(image, size, interpolation=cv2.INTER_AREA).astype(np.float32)
    value = colour @ np.array([0.10, 0.55, 0.35], np.float32)  # blue, green, red
    dark, light = np.percentile(value if alpha is None else value[alpha > 200], [1, 99])
    value = low + np.clip((value - dark) / (light - dark), 0, 1) ** curve * (high - low)
    if blur:
        value, alpha = soften(value, alpha, blur)
    # Slightly warm, to sit with the bone-coloured text.
    channels = [value, value * 0.99, value * 0.965]
    pixels = np.clip(np.dstack(channels), 0, 255).astype(np.uint8)
    return Image.fromarray(pixels if alpha is None else np.dstack([pixels, alpha]))


def soften(value, alpha, radius):
    def spread(plane):
        return cv2.GaussianBlur(plane.astype(np.float32), (0, 0), radius, borderType=cv2.BORDER_REPLICATE)

    if alpha is None:
        return spread(value), None
    cover = spread(alpha)
    # Premultiplied again, or the empty pixels would darken the edges.
    return spread(value * (alpha / 255.0)) * 255.0 / np.maximum(cover, 1), np.clip(cover, 0, 255).astype(np.uint8)


def save(image, name, quality):
    path = OUT / f"{name}.webp"
    image.save(path, "WEBP", quality=quality, alpha_quality=85, method=6, use_sharp_yuv=True)
    return path.stat().st_size


def fit(image, width):
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


OUT.mkdir(parents=True, exist_ok=True)
total = {}
layers = {}
for name, (file, low, high, curve, blur, quality, focus) in LAYERS.items():
    layer = layers[name] = grey(HERE / file, low, high, curve, blur)
    for width in (2688, 2000, 1440):
        total[width] = total.get(width, 0) + save(fit(layer, width), f"{name}-{width}", quality)
    # Phones get a 3:4 crop, centred where the old object-position put a 697 px wide window.
    left = round(min(max(focus * (WIDTH - 697) + 348 - 567, 0), WIDTH - 1134))
    crop = layer.crop((left, 0, left + 1134, HEIGHT)).resize((900, 1200), Image.LANCZOS)
    total["phone"] = total.get("phone", 0) + save(crop, f"{name}-phone", quality)

logo = Image.open(HERE / "logo.webp").convert("RGBA")
for width in (1836, 1000):
    save(fit(logo, width), f"logo-{width}", 80)
word = fit(logo.crop((0, 0, logo.width, 435)), 342)  # the name without the line below it
save(word, "logo-nav", 80)
dark = Image.new("RGBA", word.size, INK + (0,))
dark.putalpha(word.getchannel("A"))
save(dark, "logo-nav-dark", 80)

# The picture shown with shared links: the opening at 1200 by 630, land in front of the sky, logo in front of the buttes.
scene = layers["sky"].convert("RGBA")
scene.alpha_composite(layers["far"].transform(scene.size, Image.AFFINE, (1, 0, 0, 0, 1, round(HEIGHT * 0.15))))
scene.alpha_composite(layers["mid"])
scene.alpha_composite(layers["near"])
large = fit(logo, 1560)
scene.alpha_composite(large, ((WIDTH - large.width) // 2, 330))
scene.crop((0, 60, WIDTH, 60 + round(WIDTH * 630 / 1200))).resize((1200, 630), Image.LANCZOS).convert("RGB").save(
    OUT / "preview.jpg", quality=84, optimize=True, progressive=True)

# Tab icon: the logo's first letter.
letter = logo.crop((5, 4, 281, 432))
for file, size, radius in (("icon", 96, 18), ("icon-apple", 180, 0)):
    big = size * 4
    tile = Image.new("RGBA", (big, big), (0, 0, 0, 0))
    ImageDraw.Draw(tile).rounded_rectangle((0, 0, big - 1, big - 1), radius * 4, fill=INK + (255,))
    height = round(big * 0.74)
    mark = letter.resize((round(letter.width * height / letter.height), height), Image.LANCZOS)
    tile.alpha_composite(mark, ((big - mark.width) // 2, (big - height) // 2))
    tile.resize((size, size), Image.LANCZOS).save(OUT / f"{file}.png", optimize=True)

print({key: f"{size // 1024} KB" for key, size in total.items()})
