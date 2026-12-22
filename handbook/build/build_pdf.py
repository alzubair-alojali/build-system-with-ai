"""Build handbook/handbook.pdf from handbook/README.md.

Usage:   python handbook/build/build_pdf.py
Needs:   pip install markdown, and Chrome or Edge installed (it prints the page to PDF).
Options: --keep-html  keep the intermediate HTML page next to this script.
"""

import html
import json
import pathlib
import re
import subprocess
import sys

import markdown

HERE = pathlib.Path(__file__).resolve().parent
HANDBOOK = HERE.parent
REPO = HANDBOOK.parent
SOURCE = HANDBOOK / "README.md"
OUTPUT = HANDBOOK / "handbook.pdf"
PAGE = HERE / "_handbook.html"

COVER = {
    "kicker": "ورشة عملية",
    "title": ["بناء الأنظمة والتطبيقات", "بالذكاء الاصطناعي"],
    "label": "الـ handbook",
    "lede": "المرجع بعد الورشة: الطريقة خطوة بخطوة، البرومبتات، التأكد من الكود، النشر، والأدوات.",
    "meta": [("تقديم", "الزبير الاوجلي"), ("التاريخ", "22 ديسمبر 2026"), ("الموقع", "alzubair.dev")],
    "repo": "github.com/alzubair-alojali/build-system-with-ai",
}

BROWSERS = [
    r"C:\Program Files\Google\Chrome\Application\chrome.exe",
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
]


def read_source():
    text = SOURCE.read_text(encoding="utf-8")
    # Parts meant only for the GitHub page (such as the link to this PDF).
    text = re.sub(r"<!-- md-only -->.*?<!-- /md-only -->\n?", "", text, flags=re.S)
    # The wrapper that makes GitHub lay the page out right to left.
    text = re.sub(r'^<div dir="rtl">\s*$', "", text, flags=re.M)
    text = re.sub(r"^</div>\s*$", "", text, flags=re.M)
    return text


def to_html(text):
    body = markdown.markdown(text, extensions=["tables", "fenced_code", "sane_lists"], output_format="html")
    # The cover carries the title, so the first heading goes.
    body = re.sub(r"<h1>.*?</h1>", "", body, count=1, flags=re.S)
    # The paragraph after it becomes the introduction.
    body = re.sub(r"<p>", '<p class="intro">', body, count=1)
    # The contents list gets its own look and stays on the introduction page.
    body = re.sub(r"<h2>(المحتويات)</h2>\s*<ol>", r'<h2 class="contents">\1</h2>\n<ol class="toc">', body, count=1)
    # The one-page summary is set tighter so it fits on its page.
    start = body.find('<h2><a id="sheet">')
    if start > -1:
        body = body[:start] + '<section class="sheet">' + body[start:] + "</section>"
    return body


def qr_svg():
    assets = (REPO / "presentation" / "assets.js").read_text(encoding="utf-8")
    found = re.search(r'"qr":\s*("(?:[^"\\]|\\.)*")', assets)
    return json.loads(found.group(1)) if found else ""


def cover_html():
    title = "".join("<span>%s</span>" % html.escape(line) for line in COVER["title"])
    meta = "".join("<li><span>%s</span>%s</li>" % (html.escape(k), html.escape(v)) for k, v in COVER["meta"])
    rings = "".join('<i style="width:%dmm;height:%dmm"></i>' % (size, size) for size in range(50, 261, 42))
    return (
        '<section class="cover"><div class="top"></div><div class="rings">%s</div>'
        '<div class="text"><p class="kicker">%s</p><h1>%s</h1><p class="label">%s</p><p class="lede">%s</p></div>'
        '<ul class="meta">%s</ul><div class="qr"><div class="box">%s</div><p>%s</p></div></section>'
    ) % (rings, html.escape(COVER["kicker"]), title, html.escape(COVER["label"]), html.escape(COVER["lede"]),
         meta, qr_svg(), html.escape(COVER["repo"]))


def build_page():
    page = (
        '<!DOCTYPE html>\n<html lang="ar" dir="rtl">\n<head>\n<meta charset="utf-8">\n'
        "<title>الـ handbook: بناء الأنظمة والتطبيقات بالذكاء الاصطناعي</title>\n"
        '<link rel="stylesheet" href="handbook.css">\n</head>\n<body>\n%s\n<main>\n%s\n</main>\n</body>\n</html>\n'
    ) % (cover_html(), to_html(read_source()))
    PAGE.write_text(page, encoding="utf-8", newline="\n")


def find_browser():
    for path in BROWSERS:
        if pathlib.Path(path).exists():
            return path
    sys.exit("Chrome or Edge was not found. Add its path to BROWSERS in this script.")


def print_pdf():
    command = [
        find_browser(),
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        "--virtual-time-budget=10000",
        "--print-to-pdf=%s" % OUTPUT,
        PAGE.as_uri(),
    ]
    result = subprocess.run(command, capture_output=True, text=True, timeout=180)
    if result.returncode != 0 or not OUTPUT.exists():
        sys.exit("The browser did not write the PDF:\n%s" % result.stderr[-2000:])


def main():
    build_page()
    print_pdf()
    if "--keep-html" not in sys.argv:
        PAGE.unlink()
    print("wrote %s (%d KB)" % (OUTPUT, OUTPUT.stat().st_size // 1024))


if __name__ == "__main__":
    main()
