#!/usr/bin/env python3
"""Create identically framed 1920x1080 WebP copies of the concept photo pairs.

Originals are left untouched in assets/library/concepts/pairs/.
The normalized copies are written to assets/library/concepts/pairs-normalized/.
"""
from pathlib import Path
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "assets" / "library" / "concepts" / "pairs"
DEST = ROOT / "assets" / "library" / "concepts" / "pairs-normalized"
SIZE = (1920, 1080)

FILES = (
    "Jadalnia.webp",
    "Jadalnia-koncept.webp",
    "Ogrod-zimowy.webp",
    "Ogrod-zimowy-koncept.webp",
    "kuchnia.webp",
    "kuchnia-koncept.webp",
)


def main() -> None:
    DEST.mkdir(parents=True, exist_ok=True)

    # Do not keep old landscape crops of the two portrait sauna originals.
    for portrait_name in ("sauna.webp", "sauna-koncept.webp"):
        obsolete = DEST / portrait_name
        if obsolete.exists():
            obsolete.unlink()
            print(f"Removed cropped portrait copy: {obsolete.relative_to(ROOT)}")

    missing = [name for name in FILES if not (SOURCE / name).is_file()]
    if missing:
        raise SystemExit("Missing source image(s): " + ", ".join(missing))

    for name in FILES:
        source_path = SOURCE / name
        output_path = DEST / name

        with Image.open(source_path) as source:
            image = ImageOps.exif_transpose(source)
            image = ImageOps.fit(
                image,
                SIZE,
                method=Image.Resampling.LANCZOS,
                centering=(0.5, 0.5),
            ).convert("RGB")
            icc_profile = source.info.get("icc_profile")

            save_options = {
                "format": "WEBP",
                "quality": 90,
                "method": 6,
            }
            if icc_profile:
                save_options["icc_profile"] = icc_profile

            image.save(output_path, **save_options)
            print(
                f"{name}: {source.width}x{source.height} -> "
                f"{SIZE[0]}x{SIZE[1]} ({output_path.relative_to(ROOT)})"
            )


if __name__ == "__main__":
    main()
