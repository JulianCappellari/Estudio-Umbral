"""Exporta la segunda producción visual. Python, Pillow, NumPy y FFmpeg en PATH."""

from pathlib import Path
import subprocess

import numpy as np
from PIL import Image, ImageCms, ImageOps

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"
MOTION_MASTER = ROOT.parent / "originales" / "hero-umbral.png"
SRGB_PROFILE = ImageCms.ImageCmsProfile(ImageCms.createProfile("sRGB")).tobytes()
WIDTH, HEIGHT, FPS, FRAME_COUNT = 1440, 810, 24, 108

STILLS = (
    ("especialidades-doble-lectura", (480, 880), 82),
    ("trabajo-lectura-activa", (640, 1200), 81),
    ("equipo-mesa-compartida", (640, 1200), 82),
)


def export_webp(image, destination, quality):
    image.save(destination, quality=quality, method=6, icc_profile=SRGB_PROFILE)
    size = destination.stat().st_size / 1024
    print(f"{destination.name}: {image.width}x{image.height}, {size:.1f} KiB")


def export_stills():
    for name, widths, quality in STILLS:
        with Image.open(ROOT / "originales" / f"{name}.png") as master:
            original = ImageOps.exif_transpose(master).convert("RGB")
        for width in widths:
            height = round(width * original.height / original.width)
            image = original.resize((width, height), Image.Resampling.LANCZOS)
            export_webp(image, WEB / f"{name}-{width}.webp", quality)


def smoothstep(start, end, value):
    t = np.clip((value - start) / (end - start), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def to_linear(value):
    return np.where(value <= 0.04045, value / 12.92, ((value + 0.055) / 1.055) ** 2.4)


def to_rgb(value):
    value = np.clip(value, 0.0, 1.0)
    srgb = np.where(value <= 0.0031308, 12.92 * value, 1.055 * value ** (1.0 / 2.4) - 0.055)
    return np.rint(srgb * 255.0).astype(np.uint8)


def motion_frames():
    with Image.open(MOTION_MASTER) as master:
        original = master.convert("RGB")
    x = np.linspace(0, 1, WIDTH, dtype=np.float32)[None, :]
    y = np.linspace(0, 1, HEIGHT, dtype=np.float32)[:, None]

    # Keep the light on the inset wall and floor, outside the copy area.
    inset = smoothstep(0.651, 0.663, x) * (1.0 - smoothstep(0.777, 0.796, x))
    inset = inset * (1.0 - smoothstep(0.67, 0.75, y))
    floor = smoothstep(0.76, 0.82, y) * (1.0 - smoothstep(0.87, 0.95, y))
    floor = floor * smoothstep(0.65, 0.68, x) * (1.0 - smoothstep(0.765, 0.825, x))

    for index in range(FRAME_COUNT):
        time = index / FPS
        push = float(smoothstep(0.25, 3.85, time))
        light = float(smoothstep(0.32, 3.72, time))
        zoom = 1.0 + 0.018 * push
        crop_width, crop_height = original.width / zoom, original.height / zoom
        dx = (original.width - crop_width) * 0.70
        dy = (original.height - crop_height) * 0.58
        frame = original.resize(
            (WIDTH, HEIGHT),
            Image.Resampling.LANCZOS,
            box=(dx, dy, dx + crop_width, dy + crop_height),
        )

        if light == 0.0:
            yield frame
            continue
        diagonal = x - 0.714 - 0.019 * light - 0.12 * (y - 0.42)
        vertical = y - 0.28 - 0.28 * light
        reflection = np.exp(-0.5 * ((diagonal / 0.053) ** 2 + (vertical / 0.19) ** 2))
        floor_bounce = np.exp(-0.5 * (((x - 0.708) / 0.037) ** 2 + ((y - 0.84) / 0.045) ** 2))
        gain = light * (0.34 * inset * reflection + 0.13 * floor * floor_bounce)
        linear = to_linear(np.asarray(frame, dtype=np.float32) / 255.0)
        surface = smoothstep(0.028, 0.20, linear[:, :, 1])
        tone = 1.0 + (gain * surface)[:, :, None] * np.array([1.0, 0.98, 0.90], dtype=np.float32)
        yield Image.fromarray(to_rgb(linear * tone))


def export_motion():
    mp4 = WEB / "hero-umbral-luz-1440.mp4"
    webm = WEB / "hero-umbral-luz-1440.webm"
    color = ["-colorspace", "bt709", "-color_trc", "iec61966-2-1",
             "-color_primaries", "bt709", "-color_range", "tv"]
    video = [
        "ffmpeg", "-hide_banner", "-loglevel", "error", "-y",
        "-f", "rawvideo", "-pixel_format", "rgb24", "-video_size", f"{WIDTH}x{HEIGHT}",
        "-framerate", str(FPS), "-i", "-", "-filter_complex",
        "[0:v]scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,split=2[h264][vp9]",
        "-map", "[h264]", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "23",
        "-g", str(FRAME_COUNT), "-threads", "4", "-movflags", "+faststart", *color, str(mp4),
        "-map", "[vp9]", "-an", "-c:v", "libvpx-vp9", "-crf", "25", "-b:v", "0",
        "-g", str(FRAME_COUNT), "-threads", "4", "-row-mt", "1", "-cpu-used", "3", *color,
        str(webm),
    ]
    with subprocess.Popen(video, stdin=subprocess.PIPE) as encoder:
        if encoder.stdin is None:
            raise RuntimeError("No se pudo abrir el flujo de video.")
        with encoder.stdin as pipe:
            for index, frame in enumerate(motion_frames()):
                if index == 0:
                    export_webp(frame, WEB / "hero-umbral-poster-1440.webp", 84)
                pipe.write(frame.tobytes())
        if encoder.wait():
            raise RuntimeError("FFmpeg no pudo completar la codificación.")

    for clip in (mp4, webm):
        print(f"{clip.name}: {WIDTH}x{HEIGHT}, {FPS} fps, {FRAME_COUNT/FPS:.1f} s, "
              f"{clip.stat().st_size / 1024:.1f} KiB")


def main():
    WEB.mkdir(exist_ok=True)
    export_stills()
    export_motion()


if __name__ == "__main__":
    main()

