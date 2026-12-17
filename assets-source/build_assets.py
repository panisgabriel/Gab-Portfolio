import json
from collections import deque
from io import BytesIO
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont

from detect_grid import NAMES, detect_cells

ROOT = Path(".")
SRC_SHEET = ROOT / "assets-source" / "sprite-sheet.png"


def flood_fill_edge_bg(rgb: np.ndarray, bg_rgb: np.ndarray, tol: float = 22.0, extra_seed_largest_hole: bool = False):
    """Flood-fill background from cell borders inward, returning boolean bg_mask."""
    h, w, _ = rgb.shape
    dist = np.linalg.norm(rgb - bg_rgb, axis=2)
    is_bg_cand = dist <= tol

    bg_mask = np.zeros((h, w), dtype=bool)
    q = deque()

    # Seed all 4 outer edges
    for x in range(w):
        for y in (0, h - 1):
            if is_bg_cand[y, x] and not bg_mask[y, x]:
                bg_mask[y, x] = True
                q.append((y, x))
    for y in range(h):
        for x in (0, w - 1):
            if is_bg_cand[y, x] and not bg_mask[y, x]:
                bg_mask[y, x] = True
                q.append((y, x))

    while q:
        y, x = q.popleft()
        for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= ny < h and 0 <= nx < w and not bg_mask[ny, nx] and is_bg_cand[ny, nx]:
                bg_mask[ny, nx] = True
                q.append((ny, nx))

    if extra_seed_largest_hole:
        # Find largest enclosed bg-candidate component (e.g. inside deco-ring torus)
        visited = bg_mask.copy()
        best_comp = []
        for y0 in range(h):
            for x0 in range(w):
                if not visited[y0, x0] and dist[y0, x0] <= 17.0:
                    comp = []
                    cq = deque([(y0, x0)])
                    visited[y0, x0] = True
                    while cq:
                        cy, cx = cq.popleft()
                        comp.append((cy, cx))
                        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
                            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and dist[ny, nx] <= 18.0:
                                visited[ny, nx] = True
                                cq.append((ny, nx))
                    if len(comp) > len(best_comp):
                        best_comp = comp
        if len(best_comp) >= 80:
            for cy, cx in best_comp:
                bg_mask[cy, cx] = True

    return bg_mask, dist


def remove_bg_antialiased(cell_img: Image.Image, extra_hole: bool = False) -> Image.Image:
    """Remove dark background via edge flood-fill with soft alpha & edge color decontamination."""
    rgb = np.array(cell_img.convert("RGB"), dtype=np.float32)
    h, w, _ = rgb.shape

    # Local bg from 4px border of padded cell
    border = np.concatenate(
        [
            rgb[:4, :, :].reshape(-1, 3),
            rgb[-4:, :, :].reshape(-1, 3),
            rgb[:, :4, :].reshape(-1, 3),
            rgb[:, -4:, :].reshape(-1, 3),
        ],
        axis=0,
    )
    bg_rgb = np.median(border, axis=0)

    bg_mask, dist = flood_fill_edge_bg(rgb, bg_rgb, tol=22.0, extra_seed_largest_hole=extra_hole)

    # Identify 2px boundary band adjacent to bg_mask for soft alpha & decontamination
    fg_mask = ~bg_mask
    # Dilate bg_mask by 2px using shift checks
    near_bg = bg_mask.copy()
    for _ in range(2):
        padded = np.pad(near_bg, 1, mode="constant", constant_values=True)
        near_bg = (
            padded[:-2, 1:-1]
            | padded[2:, 1:-1]
            | padded[1:-1, :-2]
            | padded[1:-1, 2:]
            | near_bg
        )
    boundary = near_bg & fg_mask

    alpha = np.where(fg_mask, 1.0, 0.0).astype(np.float32)
    tol_low = 14.0
    tol_high = 54.0

    # Smooth alpha only in the boundary band touching transparent background
    b_alpha = np.clip((dist - tol_low) / (tol_high - tol_low), 0.0, 1.0)
    alpha = np.where(boundary, np.minimum(alpha, b_alpha), alpha)

    # Color decontamination on semi-transparent edge pixels to prevent dark halo
    decontam_rgb = rgb.copy()
    semi = boundary & (alpha > 0.03) & (alpha < 0.98)
    a3 = np.maximum(alpha[:, :, None], 0.12)
    recovered = (rgb - (1.0 - alpha[:, :, None]) * bg_rgb[None, None, :]) / a3
    recovered = np.clip(recovered, 0.0, 255.0)
    decontam_rgb = np.where(semi[:, :, None], recovered, decontam_rgb)

    # Zero out RGB on fully transparent pixels for cleaner compression
    decontam_rgb = np.where((alpha <= 0.02)[:, :, None], 0.0, decontam_rgb)

    rgba = np.dstack([decontam_rgb, alpha * 255.0]).round().clip(0, 255).astype(np.uint8)
    return Image.fromarray(rgba, mode="RGBA")


def crop_and_fit(im: Image.Image, target_size: int, square: bool = True, pad_ratio: float = 0.06) -> Image.Image:
    """Auto-crop to content, add ~6% even padding, and resize cleanly."""
    arr = np.array(im)
    ys, xs = np.where(arr[:, :, 3] > 8)
    if len(ys) == 0:
        return im
    x1, y1, x2, y2 = int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1
    cropped = im.crop((x1, y1, x2, y2))
    cw, ch = cropped.size

    if square:
        side = target_size
        inner = int(round(side * (1.0 - 2.0 * pad_ratio)))
        scale = min(inner / cw, inner / ch)
        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
        canvas.paste(resized, ((side - nw) // 2, (side - nh) // 2), resized)
        return canvas
    else:
        long_side = max(cw, ch)
        inner_long = int(round(target_size * (1.0 - 2.0 * pad_ratio)))
        scale = inner_long / long_side
        nw = max(1, int(round(cw * scale)))
        nh = max(1, int(round(ch * scale)))
        pad = int(round(target_size * pad_ratio))
        resized = cropped.resize((nw, nh), Image.Resampling.LANCZOS)
        canvas = Image.new("RGBA", (nw + 2 * pad, nh + 2 * pad), (0, 0, 0, 0))
        canvas.paste(resized, (pad, pad), resized)
        return canvas


def save_png_and_webp(im: Image.Image, stem_path: Path):
    """Save high-quality quantized PNG (RGBA palette) and quality-90 WebP."""
    stem_path.parent.mkdir(parents=True, exist_ok=True)
    png_path = stem_path.with_suffix(".png")
    webp_path = stem_path.with_suffix(".webp")
    im.quantize(colors=256, method=Image.Quantize.FASTOCTREE).save(
        png_path, format="PNG", optimize=True
    )
    im.save(webp_path, format="WEBP", quality=90, method=6)
    return png_path, webp_path


def trace_mono_svg(im: Image.Image, out_svg: Path, fill_hex: str = "#66cc99"):
    """
    Trace binary contours of the monochrome logo into smooth SVG paths
    using numpy-vectorized boundary extraction + RDP simplification + quadratic Beziers.
    """
    # Trace at 256x256 for crisp, compact vector curves (scaled via viewBox)
    small = im.resize((256, 256), Image.Resampling.LANCZOS)
    arr = np.array(small)
    mask = (arr[:, :, 3] > 128)
    h, w = mask.shape

    padded = np.pad(mask, 1, mode="constant", constant_values=False)
    top_edges = mask & (~padded[:-2, 1:-1])
    right_edges = mask & (~padded[1:-1, 2:])
    bottom_edges = mask & (~padded[2:, 1:-1])
    left_edges = mask & (~padded[1:-1, :-2])

    edges = {}
    def add_edge(p1, p2):
        edges.setdefault(p1, []).append(p2)

    for y, x in zip(*np.where(top_edges)):
        add_edge((int(x), int(y)), (int(x) + 1, int(y)))
    for y, x in zip(*np.where(right_edges)):
        add_edge((int(x) + 1, int(y)), (int(x) + 1, int(y) + 1))
    for y, x in zip(*np.where(bottom_edges)):
        add_edge((int(x) + 1, int(y) + 1), (int(x), int(y) + 1))
    for y, x in zip(*np.where(left_edges)):
        add_edge((int(x), int(y) + 1), (int(x), int(y)))

    loops = []
    while edges:
        start = next(iter(edges))
        nxt = edges[start].pop(0)
        if not edges[start]:
            del edges[start]
        loop = [start, nxt]
        cur = nxt
        prev = start
        while cur != start and cur in edges:
            cands = edges[cur]
            # Prefer straight or right-most turn to avoid self-crossing at diagonal touches
            if len(cands) == 1:
                pick = cands.pop(0)
            else:
                dx0, dy0 = cur[0] - prev[0], cur[1] - prev[1]
                # Cross product ordering for consistent winding
                pick = max(cands, key=lambda p: (p[0] - cur[0]) * dy0 - (p[1] - cur[1]) * dx0)
                cands.remove(pick)
            if not cands:
                del edges[cur]
            prev = cur
            cur = pick
            if cur != start:
                loop.append(cur)
        if len(loop) >= 6:
            loops.append(loop)

    def rdp_closed(pts, eps=2.2):
        # Remove collinear runs first
        cleaned = []
        n = len(pts)
        for i in range(n):
            p0 = pts[(i - 1) % n]
            p1 = pts[i]
            p2 = pts[(i + 1) % n]
            if (p1[0] - p0[0]) * (p2[1] - p1[1]) != (p1[1] - p0[1]) * (p2[0] - p1[0]):
                cleaned.append(p1)
        if len(cleaned) < 4:
            return cleaned

        def rdp_open(seq):
            if len(seq) < 3:
                return seq
            a = np.array(seq[0], dtype=float)
            b = np.array(seq[-1], dtype=float)
            ab = b - a
            ab_len = np.hypot(ab[0], ab[1])
            max_d = -1.0
            idx = 0
            for k in range(1, len(seq) - 1):
                p = np.array(seq[k], dtype=float)
                d = np.hypot(*(p - a)) if ab_len == 0 else abs(ab[0] * (a[1] - p[1]) - (a[0] - p[0]) * ab[1]) / ab_len
                if d > max_d:
                    max_d = d
                    idx = k
            if max_d > eps:
                left = rdp_open(seq[: idx + 1])
                right = rdp_open(seq[idx:])
                return left[:-1] + right
            return [seq[0], seq[-1]]

        # Split at farthest pair
        arr_c = np.array(cleaned, dtype=float)
        i0 = int(np.argmin(arr_c[:, 0] + arr_c[:, 1]))
        i1 = int(np.argmax(arr_c[:, 0] + arr_c[:, 1]))
        if i0 > i1:
            i0, i1 = i1, i0
        arc1 = cleaned[i0 : i1 + 1]
        arc2 = cleaned[i1:] + cleaned[: i0 + 1]
        s1 = rdp_open(arc1)
        s2 = rdp_open(arc2)
        return s1[:-1] + s2[:-1]

    path_cmds = []
    for loop in loops:
        pts = rdp_closed(loop, eps=0.75)
        if len(pts) < 3:
            continue
        # Midpoint quadratic Bezier smoothing for organic curves, sharp corners preserved where tight
        n = len(pts)
        mids = [((pts[i][0] + pts[(i + 1) % n][0]) / 2.0, (pts[i][1] + pts[(i + 1) % n][1]) / 2.0) for i in range(n)]
        cmds = [f"M{mids[-1][0]:.1f} {mids[-1][1]:.1f}"]
        for i in range(n):
            cx, cy = pts[i]
            mx, my = mids[i]
            cmds.append(f"Q{cx:.1f} {cy:.1f} {mx:.1f} {my:.1f}")
        cmds.append("Z")
        path_cmds.append(" ".join(cmds))

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" fill="none">\n'
        f'  <path fill-rule="evenodd" clip-rule="evenodd" fill="{fill_hex}" d="{" ".join(path_cmds)}" />\n'
        f"</svg>\n"
    )
    out_svg.write_text(svg, encoding="utf-8")


def load_fontsource_ttf(woff_path: Path, size: int) -> ImageFont.FreeTypeFont:
    """Convert @fontsource .woff to in-memory TTF for Pillow rendering."""
    tt = TTFont(woff_path)
    buf = BytesIO()
    tt.save(buf)
    buf.seek(0)
    return ImageFont.truetype(buf, size=size)


def build_og_image(logo_main: Image.Image, deco_ring: Image.Image, deco_cube: Image.Image, out_path: Path):
    """Create 1200x630 Open Graph banner."""
    W, H = 1200, 630
    bg = Image.new("RGBA", (W, H), (7, 26, 17, 255))
    draw = ImageDraw.Draw(bg)

    # Subtle radial / gradient shading
    y_grid = np.linspace(0, 1, H)[:, None]
    x_grid = np.linspace(0, 1, W)[None, :]
    r = (7 + 4 * y_grid + 6 * (1 - x_grid)).clip(0, 255)
    g = (26 + 22 * (1 - np.abs(y_grid - 0.45)) + 8 * x_grid).clip(0, 255)
    b = np.broadcast_to((17 + 10 * (1 - np.abs(y_grid - 0.5))).clip(0, 255), (H, W))
    grad = np.dstack([r, g, b, np.full((H, W), 255)]).astype(np.uint8)
    bg = Image.fromarray(grad, mode="RGBA")
    draw = ImageDraw.Draw(bg)

    # Halftone dots corners
    for gx in range(36, 260, 22):
        for gy in range(36, 220, 22):
            draw.ellipse([gx - 2, gy - 2, gx + 2, gy + 2], fill=(102, 204, 153, 45))
    for gx in range(W - 260, W - 28, 22):
        for gy in range(H - 220, H - 28, 22):
            draw.ellipse([gx - 2, gy - 2, gx + 2, gy + 2], fill=(244, 63, 126, 48))

    # Crisp frame border
    draw.rounded_rectangle([24, 24, W - 24, H - 24], radius=32, outline=(102, 204, 153, 90), width=3)

    # Place deco-ring (left) & deco-cube (right)
    ring_w = 185
    ring_h = int(round(deco_ring.height * (ring_w / deco_ring.width)))
    ring_resized = deco_ring.resize((ring_w, ring_h), Image.Resampling.LANCZOS).rotate(12, expand=True, resample=Image.Resampling.BICUBIC)
    bg.paste(ring_resized, (62, 195), ring_resized)

    cube_w = 180
    cube_h = int(round(deco_cube.height * (cube_w / deco_cube.width)))
    cube_resized = deco_cube.resize((cube_w, cube_h), Image.Resampling.LANCZOS).rotate(-10, expand=True, resample=Image.Resampling.BICUBIC)
    bg.paste(cube_resized, (W - cube_resized.width - 68, 200), cube_resized)

    # Center logo-main in upper half
    logo_target_h = 220
    logo_target_w = int(round(logo_main.width * (logo_target_h / logo_main.height)))
    logo_resized = logo_main.resize((logo_target_w, logo_target_h), Image.Resampling.LANCZOS)
    bg.paste(logo_resized, ((W - logo_target_w) // 2, 76), logo_resized)

    # Typography via @fontsource
    syne_woff = ROOT / "node_modules/@fontsource/syne/files/syne-latin-800-normal.woff"
    dm_woff = ROOT / "node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff"
    mono_woff = ROOT / "node_modules/@fontsource/space-mono/files/space-mono-latin-700-normal.woff"

    font_title = load_fontsource_ttf(syne_woff, 54)
    font_sub = load_fontsource_ttf(dm_woff, 30)
    font_tag = load_fontsource_ttf(mono_woff, 18)

    title_text = "Gabriel S. Panis"
    sub_text = "IT Student & Aspiring Web Developer"
    tag_text = "NORTHERN BUKIDNON STATE UNIVERSITY"

    tb = draw.textbbox((0, 0), title_text, font=font_title)
    tw = tb[2] - tb[0]
    draw.text(((W - tw) // 2, 336), title_text, font=font_title, fill=(242, 251, 246, 255))

    sb = draw.textbbox((0, 0), sub_text, font=font_sub)
    sw = sb[2] - sb[0]
    draw.text(((W - sw) // 2, 412), sub_text, font=font_sub, fill=(102, 204, 153, 255))

    tag_b = draw.textbbox((0, 0), tag_text, font=font_tag)
    tag_w = tag_b[2] - tag_b[0]
    pill_x1 = (W - tag_w) // 2 - 24
    pill_x2 = (W + tag_w) // 2 + 24
    draw.rounded_rectangle([pill_x1, 476, pill_x2, 520], radius=22, fill=(15, 43, 29, 255), outline=(245, 233, 66, 200), width=2)
    draw.text(((W - tag_w) // 2, 487), tag_text, font=font_tag, fill=(245, 233, 66, 255))

    bg.convert("RGB").save(out_path, format="PNG", optimize=True)


def build_contact_sheet(entries, out_path: Path):
    """Create contact sheet showing every final asset on both dark and light backgrounds."""
    cols = 6
    rows = (len(entries) + cols - 1) // cols
    cell_w = 240
    cell_h = 175
    sheet = Image.new("RGB", (cols * cell_w + 40, rows * cell_h + 60), (16, 24, 20))
    draw = ImageDraw.Draw(sheet)

    try:
        font = ImageFont.truetype("C:/Windows/Fonts/consolab.ttf", 12)
    except Exception:
        font = ImageFont.load_default()

    draw.text((20, 18), "PORTFOLIO ASSETS PREVIEW (LEFT: #0B1410 DARK | RIGHT: #FFFFFF LIGHT + #d3feea EDGE)", fill=(211, 254, 234), font=font)

    for idx, (name, im) in enumerate(entries):
        r = idx // cols
        c = idx % cols
        x0 = 20 + c * cell_w
        y0 = 46 + r * cell_h

        # Dark tile (left half) and white/mint tile (right half)
        draw.rectangle([x0 + 6, y0 + 6, x0 + 116, y0 + 118], fill=(11, 20, 16), outline=(45, 85, 65))
        draw.rectangle([x0 + 120, y0 + 6, x0 + 230, y0 + 118], fill=(255, 255, 255), outline=(211, 254, 234), width=2)

        thumb = im.copy()
        thumb.thumbnail((96, 96), Image.Resampling.LANCZOS)
        tw, th = thumb.size
        sheet.paste(thumb, (x0 + 6 + (110 - tw) // 2, y0 + 6 + (112 - th) // 2), thumb)
        sheet.paste(thumb, (x0 + 120 + (110 - tw) // 2, y0 + 6 + (112 - th) // 2), thumb)

        draw.text((x0 + 8, y0 + 126), name, fill=(242, 251, 246), font=font)

    sheet.save(out_path, format="PNG", optimize=True)


def main():
    img = Image.open(SRC_SHEET).convert("RGB")
    cells, method, _ = detect_cells(img)
    assert len(cells) == 42, f"Expected 42 cells, got {len(cells)}"
    print(f"Using {method} for 42 cells")

    w_full, h_full = img.size
    report = []
    preview_entries = []
    brand_cache = {}
    deco_cache = {}
    icon_names = []

    for idx, (x1, y1, x2, y2) in enumerate(cells):
        name = NAMES[idx]
        # Pad cell with 12px sheet margin before flood fill
        px1 = max(0, x1 - 12)
        py1 = max(0, y1 - 12)
        px2 = min(w_full, x2 + 12)
        py2 = min(h_full, y2 + 12)
        cell_crop = img.crop((px1, py1, px2, py2))

        cleaned = remove_bg_antialiased(cell_crop, extra_hole=(name in ("deco-ring", "logo-mono-mint")))

        if name.startswith("logo-") or name == "favicon-source":
            keep_aspect = name in ("logo-main", "logo-wordmark")
            final_im = crop_and_fit(cleaned, 1024, square=not keep_aspect, pad_ratio=0.06)
            brand_cache[name] = final_im
            preview_entries.append((name, final_im))

            if name != "favicon-source":
                p_png, p_webp = save_png_and_webp(final_im, ROOT / "public" / "brand" / name)
                report.append((str(p_png), final_im.size, p_png.stat().st_size))
                report.append((str(p_webp), final_im.size, p_webp.stat().st_size))
                if name == "logo-mono-mint":
                    svg_path = ROOT / "public" / "brand" / "logo-mono-mint.svg"
                    trace_mono_svg(final_im, svg_path, fill_hex="#66cc99")
                    report.append((str(svg_path), final_im.size, svg_path.stat().st_size))

        elif name.startswith("icon-"):
            im_1x = crop_and_fit(cleaned, 256, square=True, pad_ratio=0.06)
            im_2x = crop_and_fit(cleaned, 512, square=True, pad_ratio=0.06)
            preview_entries.append((name, im_1x))
            icon_names.append(name.removeprefix("icon-"))

            p1_png, p1_webp = save_png_and_webp(im_1x, ROOT / "src" / "assets" / "icons" / name)
            p2_png, p2_webp = save_png_and_webp(im_2x, ROOT / "src" / "assets" / "icons" / f"{name}@2x")
            for fp, im_ref in ((p1_png, im_1x), (p1_webp, im_1x), (p2_png, im_2x), (p2_webp, im_2x)):
                report.append((str(fp), im_ref.size, fp.stat().st_size))

        elif name.startswith("deco-"):
            final_deco = crop_and_fit(cleaned, 768, square=False, pad_ratio=0.06)
            deco_cache[name] = final_deco
            preview_entries.append((name, final_deco))

            d_png, d_webp = save_png_and_webp(final_deco, ROOT / "src" / "assets" / "decorations" / name)
            report.append((str(d_png), final_deco.size, d_png.stat().st_size))
            report.append((str(d_webp), final_deco.size, d_webp.stat().st_size))

    # Generate favicons & PWA icons from favicon-source
    fav_src = brand_cache["favicon-source"]
    fav_32 = fav_src.resize((32, 32), Image.Resampling.LANCZOS)
    fav_180 = fav_src.resize((180, 180), Image.Resampling.LANCZOS)
    fav_192 = fav_src.resize((192, 192), Image.Resampling.LANCZOS)
    fav_512 = fav_src.resize((512, 512), Image.Resampling.LANCZOS)

    ico_path = ROOT / "public" / "favicon.ico"
    fav_src.save(ico_path, format="ICO", sizes=[(16, 16), (32, 32), (48, 48)])
    fav32_path = ROOT / "public" / "favicon-32.png"
    fav_32.save(fav32_path, format="PNG", optimize=True)
    apple_path = ROOT / "public" / "apple-touch-icon.png"
    fav_180.save(apple_path, format="PNG", optimize=True)
    i192_path = ROOT / "public" / "icon-192.png"
    fav_192.save(i192_path, format="PNG", optimize=True)
    i512_path = ROOT / "public" / "icon-512.png"
    fav_512.save(i512_path, format="PNG", optimize=True)

    for fp, sz in ((ico_path, (48, 48)), (fav32_path, (32, 32)), (apple_path, (180, 180)), (i192_path, (192, 192)), (i512_path, (512, 512))):
        report.append((str(fp), sz, fp.stat().st_size))

    manifest_path = ROOT / "public" / "site.webmanifest"
    manifest = {
        "name": "Gabriel S. Panis — Portfolio",
        "short_name": "G.PANIS",
        "description": "Portfolio of Gabriel S. Panis, IT Student & Aspiring Web Developer at Northern Bukidnon State University.",
        "start_url": "/",
        "display": "standalone",
        "background_color": "#071A11",
        "theme_color": "#071A11",
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
        ],
    }
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    report.append((str(manifest_path), "-", manifest_path.stat().st_size))

    # Generate OG image
    og_path = ROOT / "public" / "og-image.png"
    build_og_image(brand_cache["logo-main"], deco_cache["deco-ring"], deco_cache["deco-cube"], og_path)
    report.append((str(og_path), (1200, 630), og_path.stat().st_size))

    # Generate preview contact sheet
    preview_path = ROOT / "assets-source" / "preview.png"
    build_contact_sheet(preview_entries, preview_path)

    # Write size report JSON for easy summary verification
    (ROOT / "assets-source" / "asset-report.json").write_text(
        json.dumps([{"file": f, "dim": f"{d[0]}x{d[1]}" if isinstance(d, tuple) else d, "bytes": b} for f, d, b in report], indent=2),
        encoding="utf-8",
    )

    oversized_icons = [(f, b) for f, _, b in report if "src\\assets\\icons" in f and "@2x" not in f and b > 40 * 1024]
    oversized_decos = [(f, b) for f, _, b in report if "src\\assets\\decorations" in f and b > 150 * 1024]
    print(f"Generated {len(report)} output files.")
    print("Oversized 1x icons (>40KB):", oversized_icons)
    print("Oversized decos (>150KB):", oversized_decos)


if __name__ == "__main__":
    main()
