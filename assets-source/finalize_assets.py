import json
from pathlib import Path
from PIL import Image
from build_assets import build_og_image, build_contact_sheet
from detect_grid import NAMES

ROOT = Path(".")


def main():
    # 1. Quantize + optimize all PNGs in brand, icons, decorations
    targets = (
        sorted((ROOT / "public" / "brand").glob("*.png"))
        + sorted((ROOT / "src" / "assets" / "icons").glob("*.png"))
        + sorted((ROOT / "src" / "assets" / "decorations").glob("*.png"))
        + [ROOT / "public" / "icon-512.png", ROOT / "public" / "icon-192.png", ROOT / "public" / "apple-touch-icon.png"]
    )
    for p in targets:
        im = Image.open(p).convert("RGBA")
        im.quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(p, format="PNG", optimize=True)

    # 2. Build OG image
    logo_main = Image.open(ROOT / "public" / "brand" / "logo-main.png").convert("RGBA")
    deco_ring = Image.open(ROOT / "src" / "assets" / "decorations" / "deco-ring.png").convert("RGBA")
    deco_cube = Image.open(ROOT / "src" / "assets" / "decorations" / "deco-cube.png").convert("RGBA")
    og_path = ROOT / "public" / "og-image.png"
    build_og_image(logo_main, deco_ring, deco_cube, og_path)

    # 3. Build preview sheet from final files
    preview_entries = []
    for name in NAMES:
        if name == "favicon-source":
            im = Image.open(ROOT / "public" / "icon-192.png").convert("RGBA")
        elif name.startswith("logo-"):
            im = Image.open(ROOT / "public" / "brand" / f"{name}.png").convert("RGBA")
        elif name.startswith("icon-"):
            im = Image.open(ROOT / "src" / "assets" / "icons" / f"{name}.png").convert("RGBA")
        else:
            im = Image.open(ROOT / "src" / "assets" / "decorations" / f"{name}.png").convert("RGBA")
        preview_entries.append((name, im))

    build_contact_sheet(preview_entries, ROOT / "assets-source" / "preview.png")

    # 4. Build full report JSON
    all_files = (
        sorted((ROOT / "public" / "brand").glob("*.*"))
        + sorted((ROOT / "src" / "assets" / "icons").glob("*.*"))
        + sorted((ROOT / "src" / "assets" / "decorations").glob("*.*"))
        + [
            ROOT / "public" / "favicon.ico",
            ROOT / "public" / "favicon-32.png",
            ROOT / "public" / "apple-touch-icon.png",
            ROOT / "public" / "icon-192.png",
            ROOT / "public" / "icon-512.png",
            ROOT / "public" / "site.webmanifest",
            ROOT / "public" / "og-image.png",
        ]
    )
    report = []
    for f in all_files:
        dim = "-"
        if f.suffix.lower() in (".png", ".webp"):
            with Image.open(f) as im:
                dim = f"{im.width}x{im.height}"
        elif f.suffix.lower() == ".ico":
            dim = "16/32/48"
        report.append({"file": str(f).replace("\\", "/"), "dim": dim, "bytes": f.stat().st_size})

    (ROOT / "assets-source" / "asset-report.json").write_text(json.dumps(report, indent=2), encoding="utf-8")

    over_icons = [r for r in report if "/icons/" in r["file"] and "@2x" not in r["file"] and r["bytes"] > 40 * 1024]
    over_decos = [r for r in report if "/decorations/" in r["file"] and r["bytes"] > 150 * 1024]
    print(f"Finalized {len(report)} assets.")
    print("Oversized 1x icons (>40KB):", over_icons)
    print("Oversized decos (>150KB):", over_decos)


if __name__ == "__main__":
    main()
