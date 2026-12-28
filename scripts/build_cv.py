#!/usr/bin/env python3
"""Build the public CV PDFs (EN, FR, ES) from cv/CV_<LANG>.md into assets/.

Needs fpdf2 (and optionally PyMuPDF for the sanity check) and the macOS Arial fonts:
    python3 scripts/build_cv.py
"""

import re
import sys
from pathlib import Path

from fpdf import FPDF

ROOT = Path(__file__).resolve().parent.parent

# Section headings in the order they appear in each markdown file:
# summary, skills, experience, education, certifications; plus the PDF title for each.
LANGS = {
    "EN": ["Professional summary", "Technical skills", "Professional experience", "Education", "Certifications"],
    "FR": ["Profil professionnel", "Compétences techniques", "Expérience professionnelle", "Formation", "Certifications"],
    "ES": ["Resumen profesional", "Competencias técnicas", "Experiencia profesional", "Formación académica", "Certificaciones"],
}

FONT = "/System/Library/Fonts/Supplemental/Arial.ttf"
FONT_B = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
FONT_I = "/System/Library/Fonts/Supplemental/Arial Italic.ttf"
FONT_BI = "/System/Library/Fonts/Supplemental/Arial Bold Italic.ttf"

MARGIN = 15  # mm

BODY_COLOR = (29, 36, 51)    # site text
ACCENT = (31, 95, 191)      # site blue
ACCENT_2 = (13, 107, 99)    # site teal
INK = (29, 36, 51)
MUTED = (91, 100, 116)
TINT = (232, 239, 249)
SURFACE = (243, 247, 253)    # site card background
RULE = (201, 214, 232)

# Sidebar headings that are not section titles in the markdown.
WORDS = {
    "EN": {"contact": "Contact", "languages": "Languages"},
    "FR": {"contact": "Contact", "languages": "Langues"},
    "ES": {"contact": "Contacto", "languages": "Idiomas"},
}


def strip_md(text: str) -> str:
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    return text.replace("**", "").replace("*", "").strip()


def parse_md(path: Path) -> dict:
    lines = [line.rstrip() for line in path.read_text(encoding="utf-8").splitlines()]
    data = {
        "name": "",
        "headline": "",
        "contact_lines": [],
        "summary": "",
        "skills": [],
        "jobs": [],
        "education": [],
        "certifications": [],
    }

    keys = ["summary", "skills", "jobs", "education", "certifications"]
    section = None
    section_index = -1
    current_job = None
    header_done = False

    for raw in lines:
        line = raw.strip()
        if not line:
            continue

        if line.startswith("# "):
            data["name"] = line[2:].strip()
            continue

        if line.startswith("## "):
            section_index += 1
            section = keys[section_index]
            header_done = True
            current_job = None
            continue

        if not header_done:
            if not data["headline"] and "@" not in line and not line.startswith("["):
                data["headline"] = line
            else:
                data["contact_lines"].append(line)
            continue

        if section == "summary":
            data["summary"] = (data["summary"] + " " + line).strip()
        elif section == "skills":
            match = re.match(r"^\*\*(.+?)\*\*\s*(.+)$", line)
            if match:
                data["skills"].append((match.group(1).rstrip(": "), match.group(2)))
        elif section == "jobs":
            job_match = re.match(r"^\*\*(.+?)\*\*\s*[—\-]\s*\*(.+?)\*$", line)
            if job_match:
                current_job = {
                    "title": job_match.group(1).strip(),
                    "date": job_match.group(2).strip(),
                    "bullets": [],
                }
                data["jobs"].append(current_job)
            elif line.startswith("- ") and current_job is not None:
                current_job["bullets"].append(line[2:])
        elif section == "education":
            edu_match = re.match(r"^\*\*(.+?)\*\*\s*\|\s*(.+?)\s*[—\-]\s*\*(.+?)\*$", line)
            if edu_match:
                data["education"].append(
                    {
                        "degree": edu_match.group(1).strip(),
                        "institution": edu_match.group(2).strip(),
                        "date": edu_match.group(3).strip(),
                    }
                )
        elif section == "certifications" and line.startswith("- "):
            data["certifications"].append(line[2:])

    return data


def contacts(data):
    """(text, url) pairs from the header contact lines."""
    out = []
    for line in data["contact_lines"]:
        for chunk in line.split(" | "):
            match = re.match(r"^\s*\[([^\]]+)\]\(([^)]+)\)\s*$", chunk.strip())
            out.append(match.groups() if match else (strip_md(chunk), None))
    return out


class CVPDF(FPDF):
    """One A4 page: tinted left column, experience and education on the right."""

    def __init__(self, lang, size):
        super().__init__(format="A4")
        self.set_auto_page_break(False)
        self.set_margins(MARGIN, MARGIN, MARGIN)
        self.add_font("Arial", "", FONT)
        self.add_font("Arial", "B", FONT_B)
        self.add_font("Arial", "I", FONT_I)
        self.add_font("Arial", "BI", FONT_BI)
        self.lang, self.size, self.lh = lang, size, size * 0.43

    def font(self, style="", size=None, color=BODY_COLOR):
        self.set_font("Arial", style, size or self.size)
        self.set_text_color(*color)

    def para(self, x, w, text, style="", size=None, color=BODY_COLOR, lh=None, align="L"):
        self.font(style, size, color)
        self.set_x(x)
        self.multi_cell(w, lh or self.lh, text, markdown=True, align=align, new_x="LMARGIN", new_y="NEXT")

    def heading(self, x, w, title):
        self.ln(3)
        size = self.size + 2
        self.font("B", size, ACCENT)
        while self.get_string_width(title.upper()) > w - 3:     # long titles shrink to their column
            size -= 0.2
            self.font("B", size, ACCENT)
        self.set_x(x)
        self.cell(w, 5.5, title.upper(), new_x="LMARGIN", new_y="NEXT")
        y = self.get_y() + 0.6
        self.set_draw_color(*RULE)
        self.set_line_width(0.3)
        self.line(x + 1, y, x + w - 1, y)
        self.set_draw_color(*ACCENT)
        self.set_line_width(1.1)
        self.line(x + 1, y, x + 13, y)
        self.set_y(y + 2.2)

    def dated(self, x, w, title, date, sub=""):
        """Title with the date at the right; `sub` goes on its own line."""
        y = self.get_y()
        self.font("I", self.size - 0.5, MUTED)
        date_w = self.get_string_width(date) + 3
        self.set_xy(x + w - date_w, y)
        self.cell(date_w, self.lh, date, align="R")
        self.set_y(y)
        self.para(x, w - date_w - 2, title, "B", self.size + 0.3, INK)
        if sub:
            self.para(x, w, sub, color=ACCENT_2)

    def bullet(self, x, w, text):
        self.set_fill_color(*ACCENT)
        self.ellipse(x + 2, self.get_y() + self.lh / 2 - 0.6, 1.2, 1.2, style="F")
        self.para(x + 4, w - 4, text)
        self.ln(0.5)

    def experience(self, x, w, data, title):
        self.heading(x, w, title)
        indent = 6
        spans = []
        for job in data["jobs"]:
            top = self.get_y()
            role, _, place = job["title"].partition(" | ")
            self.dated(x + indent, w - indent, role, job["date"], place)
            self.ln(0.6)
            for item in job["bullets"]:
                self.bullet(x + indent, w - indent, item)
            spans.append((top, self.get_y()))
            self.ln(1.4)
        self.set_draw_color(*RULE)
        self.set_line_width(0.6)
        self.line(x + 2, spans[0][0] + 2, x + 2, spans[-1][1])
        self.set_fill_color(*ACCENT)
        for top, _ in spans:
            self.ellipse(x + 0.6, top + 0.8, 2.8, 2.8, style="F")

    def education(self, x, w, data, title):
        self.heading(x, w, title)
        for item in data["education"]:
            self.dated(x, w, item["degree"], item["date"])
            self.para(x, w, item["institution"], color=MUTED)
            self.ln(0.8)

    def box(self, x, w, label, items, label_size=None):
        """Card like the site's: an optional bold blue label, then (text, url) items."""
        size, pad = self.size - 0.5, 1.3
        height = 2 * pad
        if label:
            self.font("B", label_size or self.size + 0.3)
            height += self.lh * len(self.multi_cell(w, self.lh, label, dry_run=True, output="LINES"))
        self.font(size=size)
        for text, _ in items:
            height += self.lh * len(self.multi_cell(w, self.lh, text, dry_run=True, output="LINES"))
        top = self.get_y()
        self.set_fill_color(*SURFACE)
        self.set_draw_color(*RULE)
        self.set_line_width(0.35)
        self.rect(x - 2, top, w + 4, height, style="DF", round_corners=True, corner_radius=2)
        self.set_y(top + pad)
        if label:
            self.para(x, w, label, "B", label_size or self.size + 0.3, ACCENT)
        for text, url in items:
            if url:                                     # one-line clickable contact
                self.font(size=size, color=INK)
                self.set_x(x)
                self.cell(w, self.lh, text, link=url, new_x="LMARGIN", new_y="NEXT")
            else:
                self.para(x, w, text, size=size, color=INK)
        self.set_y(top + height + 1.2)

    def render(self, data, titles):
        words = WORDS[self.lang]
        side = 66
        x, w = 7, side - 12
        self.set_fill_color(*TINT)
        self.rect(0, 0, side, self.h, style="F")
        self.set_fill_color(*ACCENT)
        self.rect(0, 0, side, 34, style="F")
        self.set_y(7)
        first, _, rest = data["name"].rpartition(" ")
        for part in (first, rest):
            self.para(x, w, part, "B", 19, (255, 255, 255), 9)
        self.set_y(self.get_y() + 1)
        self.para(x, w, data["headline"], size=11, color=(214, 228, 250), lh=5)
        self.set_y(36)
        self.heading(x - 1, w + 2, words["contact"])
        self.box(x, w, "", contacts(data))
        languages = data["skills"][-1]
        self.heading(x - 1, w + 2, titles[1])
        for label, value in data["skills"][:-1]:
            big = label.startswith(("AI ", "IA "))     # the AI group keeps a larger label
            self.box(x, w, label, [(value, None)], self.size + 0.8 if big else None)
        self.heading(x - 1, w + 2, words["languages"])
        self.box(x, w, "", [(l[:1].upper() + l[1:], None) for l in languages[1].rstrip(".").split(", ")])
        if data["certifications"]:
            self.heading(x - 1, w + 2, titles[4])
            for cert in data["certifications"]:
                self.box(x, w, "", [(cert, None)])
        self.side_end = self.get_y()

        x, w = side + 6, self.w - side - 14
        self.set_y(6)
        self.heading(x, w, titles[0])
        self.para(x, w, data["summary"])
        self.experience(x, w, data, titles[2])
        self.education(x, w, data, titles[3])


def build(lang):
    data = parse_md(ROOT / "cv" / f"CV_{lang}.md")
    if not (data["summary"] and data["skills"] and data["jobs"] and data["education"]):
        sys.exit(f"CV_{lang}.md: a section did not parse")
    # Largest body size, down to 9 pt, that keeps everything on one A4 page.
    for size in (10, 9.8, 9.6, 9.4, 9.2, 9):
        pdf = CVPDF(lang, size)
        pdf.set_title(f"{data['name'].title()} - CV")
        pdf.set_author(data["name"].title())
        pdf.add_page()
        pdf.render(data, LANGS[lang])
        end = max(pdf.get_y(), pdf.side_end)
        if end <= pdf.h - 7:
            break
    else:
        sys.exit(f"CV_{lang}: does not fit on one page")
    path = ROOT / "assets" / f"CV_Luis_Felipe_Henao_{lang}.pdf"
    pdf.output(str(path))
    print(f"{path.name}: body {size} pt, content ends at {end:.0f} of {pdf.h:.0f} mm, {pdf.pages_count} page(s)")


if __name__ == "__main__":
    for code in sys.argv[1:] or LANGS:
        build(code.upper())
