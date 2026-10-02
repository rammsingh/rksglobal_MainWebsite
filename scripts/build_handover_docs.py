"""Build the RKS Global handover documents and verified delivery archives."""

from __future__ import annotations

import csv
import hashlib
import html
import json
import re
from datetime import datetime
from pathlib import Path
from xml.sax.saxutils import escape
from zipfile import ZIP_DEFLATED, ZipFile
from zoneinfo import ZoneInfo

import markdown
from docx import Document
from docx.shared import Inches, Pt
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import inch
from reportlab.platypus import (
    LongTable, PageBreak, Paragraph, SimpleDocTemplate, Spacer, TableStyle,
)

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "docs/rks-global-ai-consultancy"
OUT = ROOT / "deliverables/rks-global-ai-consultancy"
TITLE = "RKS Global AI Consultancy"
STAMP = datetime.now(ZoneInfo("Asia/Kolkata")).strftime("%d %B %Y, %H:%M IST")


def text(value: str) -> str:
    value = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", r"\1 (\2)", value)
    value = re.sub(r"[`*]", "", value)
    return value.translate(str.maketrans({
        "–": "-", "—": "-", "→": "->", "’": "'", "“": '"', "”": '"',
    }))


def blocks(source: str):
    lines = source.splitlines()
    i = 0
    while i < len(lines):
        line = lines[i]
        if not line.strip():
            i += 1
            continue
        if line.startswith("```"):
            i += 1
            code = []
            while i < len(lines) and not lines[i].startswith("```"):
                code.append(lines[i])
                i += 1
            yield "code", "\n".join(code)
            i += 1
            continue
        if line.startswith("|"):
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                cells = [text(c.strip()) for c in lines[i].strip("|").split("|")]
                if not all(re.fullmatch(r":?-+:?", c.replace(" ", "")) for c in cells):
                    rows.append(cells)
                i += 1
            yield "table", rows
            continue
        if line.startswith("#"):
            level = len(line) - len(line.lstrip("#"))
            yield f"h{level}", text(line[level:].strip())
            i += 1
            continue
        if re.match(r"^(?:- |\d+\. )", line):
            yield "list", text(line)
            i += 1
            continue
        paragraph = [line]
        i += 1
        while i < len(lines) and lines[i].strip() and not re.match(r"^(#|```|\||- |\d+\. )", lines[i]):
            paragraph.append(lines[i])
            i += 1
        yield "p", text(" ".join(paragraph))


def render_documents(files: list[Path]) -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    html_sections = []
    doc = Document()
    doc.core_properties.title = TITLE + " - Final Acceptance and Handover"
    doc.core_properties.subject = TITLE
    doc.core_properties.author = "RKS Global project handover"
    section = doc.sections[0]
    section.header.paragraphs[0].text = TITLE
    section.footer.paragraphs[0].text = "Conditional release; see acceptance report and storage gate."
    section.left_margin = section.right_margin = Inches(0.75)
    doc.styles["Normal"].font.size = Pt(10)
    doc.add_heading(TITLE, 0)
    doc.add_paragraph("Final Acceptance and Handover Documentation")
    doc.add_paragraph("Generated: " + STAMP)
    doc.add_paragraph("Owner sign-off is not implied. Production and database readiness are separate gates.")

    styles = getSampleStyleSheet()
    styles["BodyText"].fontSize = 9
    styles["BodyText"].leading = 13
    styles["BodyText"].spaceAfter = 7
    styles.add(ParagraphStyle(name="CodeWrap", fontName="Courier", fontSize=7.5, leading=10, wordWrap="CJK", spaceAfter=8))
    styles.add(ParagraphStyle(name="CellText", fontSize=8, leading=10, wordWrap="CJK"))
    story = [
        Paragraph(TITLE, styles["Title"]),
        Paragraph("Final Acceptance and Handover Documentation", styles["Heading2"]),
        Paragraph("Generated: " + STAMP, styles["BodyText"]),
        Paragraph("Conditional release. Owner sign-off is not implied. See the UAT report and real storage acceptance gate.", styles["BodyText"]),
    ]

    for path in files:
        source = path.read_text()
        doc.add_page_break()
        story.append(PageBreak())
        html_sections.append(f'<section id="{html.escape(path.stem)}">{markdown.markdown(source, extensions=["tables", "fenced_code"])}</section>')
        for kind, value in blocks(source):
            if kind.startswith("h"):
                level = min(int(kind[1:]), 3)
                doc.add_heading(value, level)
                story.append(Paragraph(escape(value), styles[f"Heading{level}"]))
            elif kind == "table":
                if not value:
                    continue
                count = max(map(len, value))
                table = doc.add_table(rows=0, cols=count)
                table.style = "Light Shading Accent 1"
                for row in value:
                    cells = table.add_row().cells
                    for j, cell in enumerate(row):
                        cells[j].text = cell
                rows = [[Paragraph(escape(c), styles["CellText"]) for c in row] for row in value]
                pdf_table = LongTable(rows, colWidths=[6.7 * inch / count] * count, repeatRows=1)
                pdf_table.setStyle(TableStyle([
                    ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#dce8f8")),
                    ("VALIGN", (0, 0), (-1, -1), "TOP"),
                    ("GRID", (0, 0), (-1, -1), 0.3, colors.HexColor("#cbd5e1")),
                    ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                    ("TOPPADDING", (0, 0), (-1, -1), 6),
                ]))
                story.extend([pdf_table, Spacer(1, 8)])
            elif kind == "code":
                p = doc.add_paragraph(value)
                for run in p.runs:
                    run.font.name = "Courier New"
                    run.font.size = Pt(8)
                story.append(Paragraph(escape(value).replace("\n", "<br/>"), styles["CodeWrap"]))
            else:
                doc.add_paragraph(value)
                story.append(Paragraph(escape(value), styles["BodyText"]))

    doc.save(OUT / "RKS-Global-AI-Consultancy-Handover.docx")

    def footer(canvas, _document):
        canvas.setSubject(TITLE)
        canvas.setFont("Helvetica", 8)
        canvas.setFillColor(colors.HexColor("#64748b"))
        canvas.drawString(0.8 * inch, 0.45 * inch, TITLE + " | Conditional release")
        canvas.drawRightString(7.6 * inch, 0.45 * inch, str(canvas.getPageNumber()))

    SimpleDocTemplate(
        str(OUT / "RKS-Global-AI-Consultancy-Handover.pdf"),
        pagesize=(8.5 * inch, 11 * inch),
        leftMargin=0.8 * inch, rightMargin=0.8 * inch,
        topMargin=0.7 * inch, bottomMargin=0.7 * inch,
        title=TITLE + " - Final Acceptance and Handover",
        author="RKS Global project handover",
    ).build(story, onFirstPage=footer, onLaterPages=footer)

    nav = "".join(f'<a href="#{html.escape(p.stem)}">{html.escape(p.stem.replace("-", " "))}</a>' for p in files)
    page = f"""<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>{TITLE} - Handover</title>
<style>body{{font:16px/1.65 system-ui,sans-serif;margin:0;background:#f1f5f9;color:#17233c}}
header,main{{max-width:1000px;margin:auto;padding:32px 22px}}header{{background:#12325a;color:white}}
nav{{display:flex;flex-wrap:wrap;gap:8px}}nav a{{color:#dceaff;padding:5px 10px;border:1px solid #6e8eb2;border-radius:6px}}
section{{background:white;padding:28px;margin:20px 0;border-radius:12px;scroll-margin-top:20px}}
h1,h2,h3{{line-height:1.3}}table{{border-collapse:collapse;width:100%;font-size:14px}}
th,td{{border:1px solid #ccd5e0;padding:9px;text-align:left;overflow-wrap:anywhere}}th{{background:#e5edf7}}
pre{{white-space:pre-wrap;overflow-wrap:anywhere;background:#eff4fa;padding:16px}}code{{font-size:.9em}}
a{{color:#175da4;overflow-wrap:anywhere}}@media(max-width:600px){{section{{padding:18px}}table{{font-size:12px}}}}
@media print{{body{{background:white}}nav{{display:none}}section{{break-before:page;padding:0}}}}</style></head>
<body><header><h1>{TITLE}</h1><p>Final Acceptance and Handover | {STAMP}</p>
<p>Conditional release. Real inquiry storage and owner sign-off remain separate gates.</p><nav>{nav}</nav></header>
<main>{''.join(html_sections)}</main></body></html>"""
    (OUT / "RKS-Global-AI-Consultancy-Handover.html").write_text(page)


def archive_tree(destination: Path, root: Path, extra: list[tuple[Path, str]] = ()) -> None:
    with ZipFile(destination, "w", ZIP_DEFLATED) as archive:
        for path in sorted(root.rglob("*")):
            if path.is_file():
                archive.write(path, path.relative_to(root))
        for path, name in extra:
            archive.write(path, name)
    with ZipFile(destination) as archive:
        assert archive.testzip() is None, f"Bad ZIP: {destination}"


def main() -> None:
    files = [SOURCE / "README.md", *sorted(SOURCE.glob("[0-9][0-9]-*.md"))]
    assert (SOURCE / "02-acceptance-report.md").exists(), "Complete UAT report before generation."
    matrix = next(value for kind, value in blocks((SOURCE / "02-acceptance-report.md").read_text()) if kind == "table")
    with (SOURCE / "acceptance-test-matrix.csv").open("w", newline="") as stream:
        csv.writer(stream).writerows(matrix)
    render_documents(files)
    public = ROOT / "artifacts/rks-global/dist/public"
    frontend = ROOT / "RKS-Global-AI-Consultancy-GoDaddy.zip"
    archive_tree(frontend, public, [(ROOT / "artifacts/rks-global/GODADDY_DEPLOYMENT.md", "GODADDY_DEPLOYMENT.md")])
    with ZipFile(frontend) as archive:
        assert {"index.html", ".htaccess", "GODADDY_DEPLOYMENT.md"} <= set(archive.namelist())
        javascript = "\n".join(archive.read(p).decode() for p in archive.namelist() if p.endswith(".js"))
        for url in (
            "https://replit.com/@ramakant1352/RKS-Global-AI-OS",
            "https://rksenterpriseai.replit.app/",
            "https://replit.com/@ramakant1352/RKS-Global-AI-Backbone",
        ):
            assert url in javascript

    docs_zip = ROOT / "RKS-Global-AI-Consultancy-Documentation.zip"
    extra = [(path, "source/" + path.relative_to(SOURCE).as_posix()) for path in SOURCE.rglob("*") if path.is_file()]
    archive_tree(docs_zip, OUT, extra)
    deliverables = [frontend, docs_zip, *sorted(OUT.glob("RKS-Global-*.pdf")), *sorted(OUT.glob("RKS-Global-*.docx")), *sorted(OUT.glob("RKS-Global-*.html"))]
    manifest = {
        "subject": TITLE,
        "generated_at": STAMP,
        "readiness": "Conditional; real inquiry storage not certified",
        "files": [{"file": str(p.relative_to(ROOT)), "bytes": p.stat().st_size, "sha256": hashlib.sha256(p.read_bytes()).hexdigest()} for p in deliverables],
    }
    (ROOT / "deliverables/RKS-Global-AI-Consultancy-Checksums.json").write_text(json.dumps(manifest, indent=2))
    print(json.dumps({"documents": len(files), "frontend_zip": str(frontend.relative_to(ROOT)), "documentation_zip": str(docs_zip.relative_to(ROOT)), "outputs": manifest["files"]}, indent=2))


if __name__ == "__main__":
    main()