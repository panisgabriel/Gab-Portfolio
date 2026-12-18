from io import BytesIO
from pathlib import Path
import tempfile
import pymupdf
from fontTools.ttLib import TTFont

ROOT = Path(".")
OUT_PDF = ROOT / "public" / "Gabriel-S-Panis-CV.pdf"
PROFILE_JPG = ROOT / "src" / "assets" / "profile.jpg"


def woff_to_ttf_bytes(woff_path: Path) -> bytes:
    tt = TTFont(woff_path)
    tt.flavor = None
    buf = BytesIO()
    tt.save(buf)
    return buf.getvalue()


def main():
    doc = pymupdf.open()
    # A4 size: 595 x 842 pt
    page = doc.new_page(width=595, height=842)
    W, H = page.rect.width, page.rect.height

    with tempfile.TemporaryDirectory() as tmpdir:
        tmp = Path(tmpdir)
        syne_ttf = tmp / "Syne-ExtraBold.ttf"
        dm_reg_ttf = tmp / "DMSans-Regular.ttf"
        dm_bold_ttf = tmp / "DMSans-Bold.ttf"
        mono_ttf = tmp / "SpaceMono-Bold.ttf"

        syne_ttf.write_bytes(woff_to_ttf_bytes(ROOT / "node_modules/@fontsource/syne/files/syne-latin-800-normal.woff"))
        dm_reg_ttf.write_bytes(woff_to_ttf_bytes(ROOT / "node_modules/@fontsource/dm-sans/files/dm-sans-latin-400-normal.woff"))
        dm_bold_ttf.write_bytes(woff_to_ttf_bytes(ROOT / "node_modules/@fontsource/dm-sans/files/dm-sans-latin-700-normal.woff"))
        mono_ttf.write_bytes(woff_to_ttf_bytes(ROOT / "node_modules/@fontsource/space-mono/files/space-mono-latin-700-normal.woff"))

        page.insert_font(fontname="syne", fontfile=str(syne_ttf))
        page.insert_font(fontname="dm", fontfile=str(dm_reg_ttf))
        page.insert_font(fontname="dmb", fontfile=str(dm_bold_ttf))
        page.insert_font(fontname="mono", fontfile=str(mono_ttf))

        # Palette (RGB 0..1)
        DEEP = (7 / 255, 48 / 255, 26 / 255)      # #07301a
        DARK = (7 / 255, 26 / 255, 17 / 255)      # #071A11
        MINT = (102 / 255, 204 / 255, 153 / 255)  # #66cc99
        MID = (51 / 255, 153 / 255, 102 / 255)    # #339966
        LIGHT_MINT = (232 / 255, 250 / 241 / 255 if False else 250 / 255, 241 / 255)
        PINK = (244 / 255, 63 / 255, 126 / 255)   # #F43F7E
        BODY = (30 / 255, 45 / 255, 37 / 255)
        MUTED = (82 / 255, 107 / 255, 93 / 255)
        WHITE = (1, 1, 1)
        SOFT_LINE = (206 / 255, 232 / 255, 218 / 255)

        # Top Header Banner (#07301a)
        header_h = 136
        page.draw_rect(pymupdf.Rect(0, 0, W, header_h), color=None, fill=DEEP)
        # Bottom mint accent bar under header
        page.draw_rect(pymupdf.Rect(0, header_h, W, header_h + 4), color=None, fill=MINT)

        # Portrait inside rounded white frame on top-right
        photo_rect = pymupdf.Rect(W - 42 - 86, 25, W - 42, 111)
        page.draw_rect(pymupdf.Rect(photo_rect.x0 - 2, photo_rect.y0 - 2, photo_rect.x1 + 2, photo_rect.y1 + 2), color=MINT, fill=WHITE, width=1.8)
        page.insert_image(photo_rect, filename=str(PROFILE_JPG), keep_proportion=True)

        # Name & Title
        margin_x = 40
        page.insert_text((margin_x, 48), "GABRIEL S. PANIS", fontname="syne", fontsize=23, color=WHITE)
        page.insert_text((margin_x, 68), "Information Technology Student  |  Aspiring Web Developer", fontname="dmb", fontsize=11, color=MINT)

        # Contact Line 1 & 2 with clickable links
        c_y1 = 92
        page.insert_text((margin_x, c_y1), "Manolo Fortich, Bukidnon   •   09557183262   •   gabrielpanis09@gmail.com", fontname="dm", fontsize=9.2, color=(0.86, 0.96, 0.91))
        page.insert_link({"kind": pymupdf.LINK_URI, "from": pymupdf.Rect(240, c_y1 - 10, 390, c_y1 + 3), "uri": "mailto:gabrielpanis09@gmail.com"})

        c_y2 = 109
        gh_text = "github.com/panisgabriel"
        fb_text = "facebook.com/gabriel.panis.570445"
        page.insert_text((margin_x, c_y2), f"GitHub: {gh_text}   •   Facebook: {fb_text}", fontname="dm", fontsize=9.0, color=(0.86, 0.96, 0.91))
        page.insert_link({"kind": pymupdf.LINK_URI, "from": pymupdf.Rect(margin_x, c_y2 - 10, margin_x + 150, c_y2 + 3), "uri": "https://github.com/panisgabriel"})
        page.insert_link({"kind": pymupdf.LINK_URI, "from": pymupdf.Rect(margin_x + 165, c_y2 - 10, margin_x + 380, c_y2 + 3), "uri": "https://www.facebook.com/gabriel.panis.570445"})

        y = header_h + 24

        def section_heading(title: str, curr_y: float) -> float:
            page.draw_rect(pymupdf.Rect(margin_x, curr_y - 9, margin_x + 4, curr_y + 3), color=None, fill=PINK)
            page.insert_text((margin_x + 10, curr_y), title, fontname="mono", fontsize=10, color=DEEP)
            page.draw_line((margin_x, curr_y + 6), (W - margin_x, curr_y + 6), color=SOFT_LINE, width=1.0)
            return curr_y + 18

        def approx_wrap_and_draw(text: str, x: float, curr_y: float, max_w: float, fontname: str = "dm", fontsize: float = 9.5, color=BODY, line_h: float = 13.5) -> float:
            rect = pymupdf.Rect(x, curr_y - fontsize, x + max_w, curr_y + 300)
            page.insert_textbox(rect, text, fontname=fontname, fontsize=fontsize, color=color, lineheight=line_h / fontsize)
            char_w = fontsize * (0.52 if fontname != "mono" else 0.62)
            words = text.split()
            cur_len = 0.0
            lines_count = 1
            for wd in words:
                wlen = (len(wd) + 1) * char_w
                if cur_len + wlen > max_w and cur_len > 0:
                    lines_count += 1
                    cur_len = len(wd) * char_w
                else:
                    cur_len += wlen
            return curr_y + lines_count * line_h

        # 1. PROFILE / OBJECTIVE
        y = section_heading("PROFILE", y)
        intro_text = (
            "Information Technology student at Northern Bukidnon State College passionate about technology, "
            "programming, and developing innovative digital solutions. Continuously learning and improving in web "
            "development, software development, database management, and computer networking—enjoying exploring "
            "new technologies, solving problems, and building projects that improve everyday tasks and activities."
        )
        y = approx_wrap_and_draw(intro_text, margin_x, y, W - 2 * margin_x, fontname="dm", fontsize=9.4, line_h=13.5)
        y += 4
        y = approx_wrap_and_draw(
            "Career Goal: Aspiring Web Developer with strong Networking and IT Support skills.",
            margin_x, y, W - 2 * margin_x, fontname="dmb", fontsize=9.2, color=DEEP, line_h=13.0
        )
        y = approx_wrap_and_draw(
            "Guiding Belief: Dedication, continuous learning, creativity, and the willingness to face challenges.",
            margin_x, y, W - 2 * margin_x, fontname="dm", fontsize=9.2, color=MUTED, line_h=13.0
        )
        y += 14

        # 2. EDUCATION
        y = section_heading("EDUCATION", y)
        edu_entries = [
            (
                "Northern Bukidnon State College (NBSC)",
                "Present",
                "Bachelor of Science in Information Technology",
                "Focusing on web development, software engineering fundamentals, database management, and computer networking.",
            ),
            (
                "Alae National High School",
                "Completed",
                "Senior High School",
                "Completed Senior High School education.",
            ),
            (
                "Alae National High School",
                "Completed",
                "Junior High School",
                "Completed Junior High School education.",
            ),
            (
                "Gusa Elementary School",
                "Completed",
                "Elementary Education",
                "Completed primary education.",
            ),
        ]

        for school, status, prog, desc in edu_entries:
            page.insert_text((margin_x, y), school, fontname="dmb", fontsize=10.2, color=DARK)
            # Right-aligned status badge
            status_w = len(status) * 5.6 + 14
            badge_x = W - margin_x - status_w
            page.draw_rect(pymupdf.Rect(badge_x, y - 9, W - margin_x, y + 3), color=None, fill=(0.91, 0.98, 0.94))
            page.insert_text((badge_x + 7, y), status, fontname="mono", fontsize=7.8, color=MID)
            y += 13
            page.insert_text((margin_x, y), prog, fontname="dmb", fontsize=9.0, color=MID)
            y += 12
            y = approx_wrap_and_draw(desc, margin_x, y, W - 2 * margin_x, fontname="dm", fontsize=8.8, color=MUTED, line_h=12.0)
            y += 6

        y += 8

        # 3. PROJECT EXPERIENCE
        y = section_heading("PROJECTS", y)
        page.insert_text((margin_x, y), "BULIG Quest  —  Team Member", fontname="dmb", fontsize=10.5, color=DARK)
        page.insert_text((W - margin_x - 165, y), "PHP 8  •  MySQL  •  JavaScript", fontname="mono", fontsize=8.0, color=MID)
        y += 13
        proj_desc = (
            "Bukidnon's Unified Literacy and Intervention Gateway — a gamified reading web app for Grade 1 to Grade 6 "
            "pupils of DepEd Division of Bukidnon featuring leveled reading modules, Word Coach voice reading, ReadCam "
            "verification, class heatmaps, offline lessons (PWA/Service Worker), and teacher/admin dashboards."
        )
        y = approx_wrap_and_draw(proj_desc, margin_x, y, W - 2 * margin_x, fontname="dm", fontsize=9.0, color=BODY, line_h=12.8)
        y += 2
        links_line = "Repository: github.com/carlbnj7/BULIG-Quest    |    Live: bit.ly/depedbulig"
        page.insert_text((margin_x, y), links_line, fontname="dmb", fontsize=8.8, color=DEEP)
        page.insert_link({"kind": pymupdf.LINK_URI, "from": pymupdf.Rect(margin_x, y - 9, margin_x + 215, y + 3), "uri": "https://github.com/carlbnj7/BULIG-Quest"})
        page.insert_link({"kind": pymupdf.LINK_URI, "from": pymupdf.Rect(margin_x + 230, y - 9, margin_x + 360, y + 3), "uri": "https://bit.ly/depedbulig"})
        y += 20

        # 4. TECHNICAL SKILLS (2-column grid)
        y = section_heading("TECHNICAL SKILLS", y)
        col_w = (W - 2 * margin_x - 20) / 2
        skills_grid = [
            ("Web Development", "HTML5 & Semantic Markup, CSS3 & Responsive Design, JavaScript, TypeScript (Learning), React, UI Layout & Prototyping"),
            ("Software Development", "Programming Fundamentals, Object-Oriented Concepts, Problem Solving & Logic, Git & Version Control, Debugging & Testing, Algorithmic Thinking"),
            ("Database Management", "SQL Queries, Relational Schema Design, Data Modeling (ERD), CRUD Operations, Database Normalization"),
            ("Networking & IT Support", "Network Fundamentals, IP Addressing & Subnetting, Hardware Troubleshooting, OS Installation & Setup, System Maintenance, Technical Support"),
        ]

        row_y = y
        for row_idx in range(2):
            max_col_end = row_y
            for col_idx in range(2):
                cat, items = skills_grid[row_idx * 2 + col_idx]
                cx = margin_x + col_idx * (col_w + 20)
                page.draw_rect(pymupdf.Rect(cx, row_y - 10, cx + col_w, row_y + 62), color=SOFT_LINE, fill=(0.97, 0.995, 0.985), width=0.9)
                page.insert_text((cx + 8, row_y + 2), cat, fontname="dmb", fontsize=9.3, color=DEEP)
                end_y = approx_wrap_and_draw(items, cx + 8, row_y + 15, col_w - 16, fontname="dm", fontsize=8.4, color=BODY, line_h=11.5)
                if end_y > max_col_end:
                    max_col_end = end_y
            row_y = max(row_y + 72, max_col_end + 10)

        # Subtle footer line
        page.draw_line((margin_x, H - 34), (W - margin_x, H - 34), color=SOFT_LINE, width=0.8)
        page.insert_text((margin_x, H - 20), "Gabriel S. Panis  •  BSIT Student, Northern Bukidnon State College", fontname="dm", fontsize=8.2, color=MUTED)
        page.insert_text((W - margin_x - 120, H - 20), "gabrielpanis09@gmail.com", fontname="dm", fontsize=8.2, color=MID)

        OUT_PDF.parent.mkdir(parents=True, exist_ok=True)
        doc.save(OUT_PDF, garbage=4, deflate=True)

        # Render preview PNG to scratch
        pix = page.get_pixmap(dpi=150)
        preview_out = Path(r"C:\Users\kentr\.gemini\antigravity-cli\brain\6345e55a-831e-472a-a2b6-5178fbb962d3\scratch\cv-preview.png")
        pix.save(str(preview_out))
        print("Saved CV:", OUT_PDF, OUT_PDF.stat().st_size, "bytes; final content y =", row_y)


if __name__ == "__main__":
    main()
