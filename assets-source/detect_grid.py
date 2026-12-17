from pathlib import Path
from collections import deque
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

NAMES = [
    # Row 1 (brand)
    "logo-main", "logo-app-tile", "logo-wordmark", "logo-mono-mint", "logo-mono-deep-on-mint", "favicon-source",
    # Row 2 (navigation)
    "icon-home", "icon-about", "icon-education", "icon-skills", "icon-projects", "icon-contact",
    # Row 3 (info cards)
    "icon-institution", "icon-goal", "icon-focus", "icon-belief", "icon-idea", "icon-rocket",
    # Row 4 (skill categories)
    "icon-code", "icon-webapp", "icon-database", "icon-network", "icon-support", "icon-server",
    # Row 5 (social/contact)
    "icon-github", "icon-linkedin", "icon-facebook", "icon-email", "icon-phone", "icon-location",
    # Row 6 (UI)
    "icon-arrow-up-right", "icon-download", "icon-menu", "icon-close", "icon-external", "icon-sparkle",
    # Row 7 (Memphis decorations)
    "deco-ring", "deco-cube", "deco-squiggle", "deco-triangle-halftone", "deco-blob-halftone", "deco-zigzag-plus",
]


def find_runs(active_1d: np.ndarray, min_len: int = 12, merge_gap: int = 10):
    """Find contiguous True runs in a 1D boolean array, merging tiny internal gaps."""
    runs = []
    n = len(active_1d)
    i = 0
    while i < n:
        if active_1d[i]:
            j = i
            while j < n and active_1d[j]:
                j += 1
            runs.append([i, j])
            i = j
        else:
            i += 1
    # Merge runs separated by small gaps (e.g. rays/accents inside one icon)
    merged = []
    for r in runs:
        if merged and r[0] - merged[-1][1] <= merge_gap:
            merged[-1][1] = r[1]
        else:
            merged.append(r)
    return [tuple(r) for r in merged if (r[1] - r[0]) >= min_len]


def connected_components_boxes(mask: np.ndarray):
    """Fast BFS connected components on a boolean 2D mask."""
    h, w = mask.shape
    visited = np.zeros_like(mask, dtype=bool)
    boxes = []
    ys, xs = np.where(mask)
    for y0, x0 in zip(ys, xs):
        if visited[y0, x0]:
            continue
        q = deque([(int(y0), int(x0))])
        visited[y0, x0] = True
        min_x = max_x = int(x0)
        min_y = max_y = int(y0)
        area = 0
        while q:
            y, x = q.popleft()
            area += 1
            if x < min_x: min_x = x
            if x > max_x: max_x = x
            if y < min_y: min_y = y
            if y > max_y: max_y = y
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not visited[ny, nx]:
                    visited[ny, nx] = True
                    q.append((ny, nx))
        if area >= 15:
            boxes.append((min_x, min_y, max_x + 1, max_y + 1, area))
    return boxes


def detect_cells(img: Image.Image):
    arr = np.array(img.convert("RGB"), dtype=np.float32)
    h, w, _ = arr.shape
    border = np.concatenate([arr[:12, :, :].reshape(-1, 3), arr[-12:, :, :].reshape(-1, 3), arr[:, :12, :].reshape(-1, 3), arr[:, -12:, :].reshape(-1, 3)], axis=0)
    bg_rgb = np.median(border, axis=0)
    dist = np.linalg.norm(arr - bg_rgb, axis=2)

    # Foreground mask & gentle dilation
    raw_mask = dist > 16.0
    dilated_img = Image.fromarray((raw_mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
    dilated = np.array(dilated_img) > 128

    # 1. Row projection profile -> 7 rows
    row_proj = dilated.sum(axis=1) > 18
    row_runs = find_runs(row_proj, min_len=40, merge_gap=10)
    print(f"Detected {len(row_runs)} row bands: {row_runs}")

    cells = []
    method = "projection-plus-cc"
    if len(row_runs) == 7:
        for r_idx, (y1, y2) in enumerate(row_runs):
            band = dilated[y1:y2, :]
            col_proj = band.sum(axis=0) > 4
            col_runs = find_runs(col_proj, min_len=24, merge_gap=18)
            if len(col_runs) != 6:
                # Try tighter merge gap or connected components clustered into 6 columns
                col_runs = find_runs(col_proj, min_len=20, merge_gap=12)
            print(f"  Row {r_idx+1}: {len(col_runs)} col runs -> {col_runs}")
            if len(col_runs) == 6:
                for c_idx, (x1, x2) in enumerate(col_runs):
                    sub_raw = raw_mask[y1:y2, x1:x2]
                    sy, sx = np.where(sub_raw)
                    if len(sy) == 0:
                        cells.append((x1, y1, x2, y2))
                    else:
                        cells.append((int(x1 + sx.min()), int(y1 + sy.min()), int(x1 + sx.max() + 1), int(y1 + sy.max() + 1)))
            else:
                # Fallback per-row: cluster connected components by x-center into 6 column bins
                comps = connected_components_boxes(band)
                col_centers = np.linspace(w / 12, w - w / 12, 6)
                bins = [[] for _ in range(6)]
                for bx1, by1, bx2, by2, area in comps:
                    cx = (bx1 + bx2) / 2.0
                    nearest = int(np.argmin(np.abs(col_centers - cx)))
                    bins[nearest].append((bx1, y1 + by1, bx2, y1 + by2))
                for b in bins:
                    if b:
                        cells.append((min(t[0] for t in b), min(t[1] for t in b), max(t[2] for t in b), max(t[3] for t in b)))

    if len(cells) != 42:
        method = "even-grid-fallback"
        cells = []
        cw = w / 6.0
        ch = h / 7.0
        for r in range(7):
            for c in range(6):
                cells.append((int(round(c * cw)), int(round(r * ch)), int(round((c + 1) * cw)), int(round((r + 1) * ch))))

    return cells, method, bg_rgb


def main():
    src = Path("assets-source/sprite-sheet.png")
    img = Image.open(src).convert("RGB")
    cells, method, bg_rgb = detect_cells(img)
    print(f"Method: {method} | Objects detected: {len(cells)} | BG RGB: {bg_rgb.round(1)}")

    debug = img.copy()
    draw = ImageDraw.Draw(debug)
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/consolab.ttf", 14)
    except Exception:
        font = ImageFont.load_default()

    for idx, (x1, y1, x2, y2) in enumerate(cells):
        color = "#F5E942" if idx % 2 == 0 else "#F43F7E"
        draw.rectangle([x1 - 2, y1 - 2, x2 + 2, y2 + 2], outline=color, width=2)
        label = f"{idx+1}:{NAMES[idx][:10]}"
        draw.rectangle([x1 - 2, max(0, y1 - 18), x1 + 110, y1], fill="#071A11")
        draw.text((x1, max(0, y1 - 17)), label, fill="#d3feea", font=font)

    out = Path("assets-source/debug-grid.png")
    debug.save(out)
    print(f"Saved {out}")


if __name__ == "__main__":
    main()
