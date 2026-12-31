"""Makes public/art/wear.webp, the chips and scratches that age the icons. It tiles in both directions. Needs Pillow and NumPy."""
from pathlib import Path

import numpy as np
from PIL import Image

SIZE = 512
rng = np.random.default_rng(1911)
down = np.fft.fftfreq(SIZE)[:, None] * SIZE
across = np.fft.fftfreq(SIZE)[None] * SIZE


def noise(low, high, stretch=1.0, turn=0.0):
    """Even noise with details between `low` and `high` waves across the picture. A small `stretch` draws it out into lines."""
    cos, sin = np.cos(turn), np.sin(turn)
    wave = np.hypot((across * cos + down * sin) * stretch, down * cos - across * sin)
    band = np.exp(-(wave / high) ** 2) * (1 - np.exp(-(wave / low) ** 2))
    plane = np.real(np.fft.ifft2(np.fft.fft2(rng.standard_normal((SIZE, SIZE))) * band))
    return (plane - plane.mean()) / plane.std()


def above(plane, level, soft):
    return np.clip((plane - level) / soft, 0, 1)


# Wear gathers in patches, so every kind of damage leans on the same slow noise.
patches = noise(1, 5)
chips = above(noise(14, 46) + 0.62 * patches, 2.0, 0.22)
grain = above(noise(60, 130) + 0.75 * patches, 1.95, 0.3)
scratches = above(noise(8, 70, stretch=0.09, turn=0.5) + 0.5 * noise(2, 8), 2.35, 0.25)
picture = np.zeros((SIZE, SIZE, 4), np.uint8)
picture[..., 3] = 255 * (1 - np.maximum.reduce([chips, grain, scratches]))
Image.fromarray(picture).save(Path(__file__).parent.parent / "public" / "art" / "wear.webp", lossless=True, quality=100, method=6)
