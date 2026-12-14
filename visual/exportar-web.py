"""Produce los recortes y tamaños WebP aprobados para el sitio.
Ejecutar con Python 3 y Pillow: python visual/exportar-web.py
"""

from pathlib import Path

from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parent
SRGB = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()
HERO_MOBILE_CROP = (842, 6, 1586, 936)

# nombre de origen, sufijo de encuadre, anchos, calidad, caja de recorte
EXPORTS = (
    ("hero-umbral", "desktop", (1120, 1672), 83, None),
    ("hero-umbral", "mobile", (480, 744), 83, HERO_MOBILE_CROP),
    ("practicas-encastre", "", (480, 880), 82, None),
    ("credibilidad-archivo", "", (640, 1200), 82, None),
    ("firma-mesa", "", (640, 1200), 82, None),
    ("contacto-luz", "", (400, 800), 82, None),
    ("alternativa-mesa-de-trabajo", "", (1200,), 82, None),
)


def main():
    output_dir = ROOT / "web"
    output_dir.mkdir(exist_ok=True)
    for name, frame, widths, quality, crop in EXPORTS:
        with Image.open(ROOT / "originales" / f"{name}.png") as master:
            source = ImageOps.exif_transpose(master).convert("RGB")
        if crop:
            source = source.crop(crop)
        prefix = f"{name}-{frame}" if frame else name
        for width in widths:
            height = round(source.height * width / source.width)
            asset = source.resize((width, height), Image.Resampling.LANCZOS)
            output = output_dir / f"{prefix}-{width}.webp"
            asset.save(output, quality=quality, method=6, icc_profile=SRGB)
            print(f"{output.name:40s} {width:4d}×{height:<4d} {output.stat().st_size / 1024:6.1f} KiB")


if __name__ == "__main__":
    main()
