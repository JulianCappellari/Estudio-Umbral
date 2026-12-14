"""Tercera pasada (WEB-20261126-004). Reproducible: python visual/tercera-pasada/exportar.py
- grano-256.webp: grano fotográfico monocromo tileable para superficies de piedra.
- practicas-encastre-{480,880}.webp: original de Codex sin usar, exportado para Prácticas.
No modifica originales."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "visual/tercera-pasada/web"
OUT.mkdir(parents=True, exist_ok=True)

# Grano: ruido gaussiano, suavizado mínimo (grano de película, no píxel digital), tileable por FFT-wrap.
rng = np.random.default_rng(20261126)
n = rng.normal(0.0, 1.0, (256, 256))
# filtro en frecuencia (periódico => tileable sin costuras)
f = np.fft.fft2(n)
fy = np.fft.fftfreq(256)[:, None]; fx = np.fft.fftfreq(256)[None, :]
f *= np.exp(-((fx**2 + fy**2) / (2 * 0.22**2)))
g = np.real(np.fft.ifft2(f))
g = (g - g.mean()) / g.std()
img = np.clip(128 + g * 34, 0, 255).astype(np.uint8)
Image.fromarray(img, "L").save(OUT / "grano-256.webp", quality=72, method=6)

src = Image.open(ROOT / "visual/originales/practicas-encastre.png").convert("RGB")
for w in (480, 880):
    h = round(src.height * w / src.width)
    src.resize((w, h), Image.LANCZOS).save(OUT / f"practicas-encastre-{w}.webp", quality=80, method=6)

for p in sorted(OUT.iterdir()):
    print(p.name, Image.open(p).size, round(p.stat().st_size / 1024, 1), "KiB")
