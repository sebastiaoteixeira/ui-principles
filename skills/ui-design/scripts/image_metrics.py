# /// script
# requires-python = ">=3.10"
# dependencies = ["numpy", "pillow"]
# ///
"""Screenshot metrics for first-impression checks (Reinecke et al. 2013, Tuch et al. 2012, Lavie and Tractinsky 2004).

Usage: uv run image_metrics.py <screenshot.png> [--views DIR]
Prints JSON metrics; --views also writes squint, greyscale and thumbnail renderings for visual inspection.
"""

import argparse
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps


def colourfulness(rgb: np.ndarray) -> float:
    r, g, b = (rgb[..., i] for i in range(3))
    rg, yb = r - g, 0.5 * (r + g) - b
    return float(np.hypot(rg.std(), yb.std()) + 0.3 * np.hypot(rg.mean(), yb.mean()))


def png_bytes_per_megapixel(image: Image.Image) -> float:
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=True)
    return buffer.tell() / (image.width * image.height / 1e6)


def quadtree_leaves(grey: np.ndarray, threshold: float = 10, minimum: int = 8) -> int:
    height, width = grey.shape
    if grey.std() <= threshold or min(height, width) <= minimum:
        return 1
    h, w = height // 2, width // 2
    return sum(quadtree_leaves(q, threshold, minimum) for q in (grey[:h, :w], grey[:h, w:], grey[h:, :w], grey[h:, w:]))


def background_mask(rgb: np.ndarray, tolerance: float = 8) -> np.ndarray:
    colours, counts = np.unique(rgb.reshape(-1, 3), axis=0, return_counts=True)
    return np.linalg.norm(rgb - colours[counts.argmax()], axis=-1) <= tolerance


def weight_centroid_offset(grey: np.ndarray, background: np.ndarray) -> dict:
    weight = np.abs(grey - np.median(grey[background])) if background.any() else 255 - grey
    ys, xs = np.indices(grey.shape)
    total = weight.sum() or 1
    return {
        "x": float((xs * weight).sum() / total / grey.shape[1] - 0.5),
        "y": float((ys * weight).sum() / total / grey.shape[0] - 0.5),
    }


def dominant_colours(image: Image.Image, share: float = 0.005) -> list[str]:
    quantized = image.quantize(colors=64)
    palette = quantized.getpalette()
    area = image.width * image.height
    return [
        "#{:02x}{:02x}{:02x}".format(*palette[3 * index : 3 * index + 3])
        for count, index in sorted(quantized.getcolors(), reverse=True)
        if count / area >= share
    ]


def metrics(image: Image.Image) -> dict:
    rgb = np.asarray(image, dtype=float)
    grey_image = ImageOps.grayscale(image)
    grey = np.asarray(grey_image, dtype=float)
    edges = np.asarray(grey_image.filter(ImageFilter.FIND_EDGES), dtype=float)
    hsv = np.asarray(image.convert("HSV"), dtype=float)
    background = background_mask(rgb)
    return {
        "size": [image.width, image.height],
        "colourfulness": round(colourfulness(rgb), 1),
        "saturated_area": round(float(((hsv[..., 1] > 128) & (hsv[..., 2] > 64)).mean()), 3),
        "png_bytes_per_megapixel": round(png_bytes_per_megapixel(image)),
        "edge_density": round(float((edges > 32).mean()), 3),
        "quadtree_leaves": quadtree_leaves(grey),
        "whitespace_ratio": round(float(background.mean()), 3),
        "weight_centroid_offset": {k: round(v, 3) for k, v in weight_centroid_offset(grey, background).items()},
        "dominant_colours": dominant_colours(image),
    }


def write_views(image: Image.Image, directory: Path) -> None:
    directory.mkdir(parents=True, exist_ok=True)
    sigma = 10 * image.width / 1440
    image.filter(ImageFilter.GaussianBlur(sigma)).save(directory / "squint.png")
    ImageOps.grayscale(image).save(directory / "greyscale.png")
    image.reduce(8).save(directory / "thumbnail.png")


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument("screenshot", type=Path)
    parser.add_argument("--views", type=Path, help="directory for squint, greyscale and thumbnail renderings")
    args = parser.parse_args()
    image = Image.open(args.screenshot).convert("RGB")
    print(json.dumps(metrics(image), indent=2))
    if args.views:
        write_views(image, args.views)


if __name__ == "__main__":
    main()
