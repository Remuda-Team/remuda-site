"""Remakes public/art from the originals beside this file. Needs Pillow, NumPy and OpenCV."""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageChops

HERE = Path(__file__).parent
OUT = HERE.parent / "public" / "art"
WIDTH, HEIGHT = 2688, 1512
INK = (18, 18, 17)
BONE = (235, 231, 221)
# The buttes are drawn this many pixels too low. Raised, their cliff sits exactly behind the same cliff on the ridge.
FAR_RAISE = 382

# name: file, brightness at the top and bottom of the picture, blur, WebP quality, where phones look (0 left, 1 right)
# The camera is focused on the ridge and the logo: the blur is a radius in pixels at full width.
# The sky is darkest at the top, so the menu is readable. The nearest land is dark, to frame the rest.
LAYERS = {
    "sky": ("sky.jpg", 0.62, 1.0, 5.0, 68, 0.50),
    "far": ("far.png", 1.0, 1.0, 2.5, 74, 0.68),
    "mid": ("mid.png", 0.9, 0.9, 0, 74, 0.50),
    "near": ("near.png", 0.75, 0.55, 3.5, 72, 0.42),
}


def tone(path, top, bottom, blur):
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
    colour = colour * np.linspace(top, bottom, HEIGHT, dtype=np.float32)[:, None, None]
    if blur:
        colour, alpha = soften(colour, alpha, blur)
    pixels = np.clip(colour[..., ::-1], 0, 255).astype(np.uint8)  # OpenCV keeps blue first
    return Image.fromarray(pixels if alpha is None else np.dstack([pixels, alpha]))


def soften(colour, alpha, radius):
    def spread(plane):
        return cv2.GaussianBlur(plane.astype(np.float32), (0, 0), radius, borderType=cv2.BORDER_REPLICATE)

    if alpha is None:
        return spread(colour), None
    cover = spread(alpha)
    # Premultiplied again, or the empty pixels would darken the edges.
    colour = spread(colour * (alpha[..., None] / 255.0)) * 255.0 / np.maximum(cover, 1)[..., None]
    return colour, np.clip(cover, 0, 255).astype(np.uint8)


def save(image, name, quality):
    path = OUT / f"{name}.webp"
    image.save(path, "WEBP", quality=quality, alpha_quality=85, method=6, use_sharp_yuv=True)
    return path.stat().st_size


def fit(image, width):
    return image.resize((width, round(image.height * width / image.width)), Image.LANCZOS)


OUT.mkdir(parents=True, exist_ok=True)
total = {}
layers = {}
for name, (file, top, bottom, blur, quality, focus) in LAYERS.items():
    layer = tone(HERE / file, top, bottom, blur)
    if name == "far":
        layer = layer.transform(layer.size, Image.AFFINE, (1, 0, 0, 0, 1, FAR_RAISE))
    layers[name] = layer
    for width in (2688, 2000, 1440):
        total[width] = total.get(width, 0) + save(fit(layer, width), f"{name}-{width}", quality)
    # Phones get a 3:4 crop, centred where the old object-position put a 697 px wide window.
    left = round(min(max(focus * (WIDTH - 697) + 348 - 567, 0), WIDTH - 1134))
    crop = layer.crop((left, 0, left + 1134, HEIGHT)).resize((900, 1200), Image.LANCZOS)
    total["phone"] = total.get("phone", 0) + save(crop, f"{name}-phone", quality)


def trimmed(file):
    """The picture without its empty margin, faint specks in the margin included."""
    image = Image.open(HERE / file).convert("RGBA")
    # The originals stop just short of solid, which would let the sky through.
    alpha = image.getchannel("A").point(lambda a: min(255, max(0, round((a - 8) * 255 / 240))))
    image.putalpha(alpha)
    return image.crop(alpha.getbbox())


outlined = trimmed("logo-outline.webp")
for width in (1800, 1000):
    save(fit(outlined, width), f"logo-{width}", 80)

# The riders as one flat shape: the colours count, the black outline does not.
drawn = np.asarray(trimmed("icon.webp")).astype(np.float32)
flat = Image.fromarray(np.clip(drawn[..., :3].max(axis=2) * drawn[..., 3] / 255 / 83 * 255, 0, 255).astype(np.uint8))
box = flat.point(lambda a: 255 if a > 40 else 0).getbbox()
flat = flat.crop(box)
# Where the drawing is red: the rider in front.
front = Image.fromarray(np.where(drawn[..., 0] - drawn[..., 1] > 30, 255, 0).astype(np.uint8)).crop(box)


def solid(cover, colour, strength=1.0):
    image = Image.new("RGBA", cover.size, colour + (0,))
    image.putalpha(cover.point(lambda a: round(a * strength)))
    return image


# The menu's logo has no outline and no line below the name. Beside it are the flat riders, the one in front slightly red.
logo = Image.open(HERE / "logo.webp").convert("RGBA")
word = fit(logo.crop((0, 0, logo.width, 435)), 342)
dark = solid(word.getchannel("A"), INK)
size = (round(flat.width * 74 / flat.height), 74)
beside, ahead = flat.resize(size, Image.LANCZOS), front.resize(size, Image.LANCZOS)
for name, letters, red, grey in (
    ("logo-nav", word, (204, 92, 80), (152, 148, 140)),
    ("logo-nav-dark", dark, (142, 44, 36), (98, 94, 87)),
):
    riders = Image.composite(Image.new("RGB", size, red), Image.new("RGB", size, grey), ahead).convert("RGBA")
    riders.putalpha(beside)
    menu_logo = Image.new("RGBA", (size[0] + 22 + word.width, word.height), grey + (0,))
    menu_logo.paste(riders, (0, (word.height - size[1]) // 2))
    menu_logo.paste(letters, (size[0] + 22, 0))
    save(menu_logo, name, 80)
print("menu logo", menu_logo.size)

# The riders as a faint background that repeats in rows climbing at 30 degrees. Shown at half this size.
tilted = fit(flat, 124).rotate(30, Image.BICUBIC, expand=True)
wide, tall = 304, 176  # tall / wide is the slope of 30 degrees, so each rider stands in line with the next
tile = Image.new("L", (wide, tall), 0)
for x in (0, wide // 2, wide):
    for y in (0, tall // 2, tall):
        if (x == wide // 2) == (y == tall // 2):
            spot = Image.new("L", tile.size, 0)
            spot.paste(tilted, (x - tilted.width // 2, y - tilted.height // 2))
            tile = ImageChops.lighter(tile, spot)
for name, colour, strength in (("riders-bone", BONE, 0.045), ("riders-ink", INK, 0.035)):
    solid(tile, colour, strength).save(OUT / f"{name}.webp", "WEBP", lossless=True, method=6)

# The picture shown with shared links: the opening at 1200 by 630, with a larger logo because chats show it small.
# Discord and others remember pictures by address, so give a changed one a new name here and in .vitepress/config.ts.
scene = layers["sky"].convert("RGBA")
for name in ("far", "mid", "near"):
    scene.alpha_composite(layers[name], (0, 290))
large = fit(outlined, 2040)
scene.alpha_composite(large, ((WIDTH - large.width) // 2, 270))
scene.crop((0, 60, WIDTH, 60 + round(WIDTH * 630 / 1200))).resize((1200, 630), Image.LANCZOS).convert("RGB").save(
    OUT / "share.jpg", quality=88, optimize=True, progressive=True)

# A dry-brush edge that repeats sideways without a seam: ragged along the top, solid at the bottom.
rng = np.random.default_rng(7)
wide, tall = 2400, 80
wave = np.fft.rfftfreq(wide, 1 / wide)


def ragged(slope, low, high):
    strength = np.where((wave >= low) & (wave <= high), 1 / np.maximum(wave, 1) ** slope, 0)
    line = np.fft.irfft(strength * np.exp(2j * np.pi * rng.random(wave.size)), wide)
    return line / np.abs(line).max()


rows = np.arange(tall)[:, None]
cover = rows - (38 + 18 * ragged(1.1, 3, 90) + 6 * ragged(0.6, 60, 420))
# Bristles: long thin strokes that break up near the edge.
streaks = cv2.GaussianBlur(np.tile(rng.random((tall, wide)).astype(np.float32), (1, 3)), (0, 0), sigmaX=34, sigmaY=1.1)
streaks = streaks[:, wide:2 * wide]
streaks = (streaks - streaks.mean()) / streaks.std()
edge = np.clip(cover + 4 * streaks * np.clip(1 - np.abs(cover) / 16, 0, 1) + 0.5, 0, 1)
edge[-12:] = 1
brush = Image.new("RGBA", (wide, tall), (255, 255, 255, 0))
brush.putalpha(Image.fromarray((edge * 255).astype(np.uint8)))
save(brush, "edge", 60)

# Tab icon: the three riders, as wide as the square allows. Phones need a filled square, so theirs has the sky behind it.
riders = trimmed("icon.webp")
for file, size, share in (("icon", 96, 1), ("icon-apple", 180, 0.86)):
    if file == "icon":
        tile = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    else:
        tile = layers["sky"].crop((600, 0, 600 + HEIGHT, HEIGHT)).resize((size, size), Image.LANCZOS).convert("RGBA")
    mark = fit(riders, round(size * share))
    tile.alpha_composite(mark, ((size - mark.width) // 2, (size - mark.height) // 2))
    tile.save(OUT / f"{file}.png", optimize=True)

print({key: f"{size // 1024} KB" for key, size in total.items()})
