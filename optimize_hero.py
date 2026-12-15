
from PIL import Image, ImageOps
from pathlib import Path

path = Path("assets/img/hero.webp")

with Image.open(path) as img:
    img = ImageOps.exif_transpose(img)
    img = img.convert("RGB")

    img.thumbnail((1200, 1400), Image.Resampling.LANCZOS)

    img.save(
        path,
        "WEBP",
        quality=78,
        method=6
    )

print("Hero image optimized!")
print(f"New size: {path.stat().st_size / 1024:.1f} KB")
