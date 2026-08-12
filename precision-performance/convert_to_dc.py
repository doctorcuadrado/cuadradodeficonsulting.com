from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent


def convert(html_name, js_name, output_name):
    html = (ROOT / html_name).read_text(encoding="utf-8")
    js = (ROOT / "assets" / js_name).read_text(encoding="utf-8")

    head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
    body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)

    # Claude Design does not need deployment-only policy/canonical/preload tags.
    head = re.sub(r"\s*<meta http-equiv=\"Content-Security-Policy\"[^>]*>", "", head)
    head = re.sub(r"\s*<link rel=\"canonical\"[^>]*>", "", head)
    head = re.sub(r"\s*<link rel=\"preload\"[^>]*>", "", head)
    head = re.sub(r"\s*<link rel=\"icon\"[^>]*>", "", head)

    # Use Google Fonts in the editor; deployed builds keep the local WOFF2 files.
    head = re.sub(
        r"\s*@font-face\{font-family:'Hanken Grotesk'.*?\}\s*"
        r"@font-face\{font-family:'Newsreader'.*?\}\s*",
        "\n",
        head,
        count=1,
        flags=re.S,
    )
    font_links = (
        '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="">\n'
        '<link href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700;800&amp;family=Newsreader:ital,opsz,wght@1,16..72,300..500&amp;display=swap" rel="stylesheet">\n'
    )
    head = font_links + head

    # The production bootstrap is not part of a Claude Design component.
    body = re.sub(r"\s*<script src=\"assets/[^\"]+\" defer></script>\s*$", "", body)
    js = re.sub(r"^/\* DCLogic.*?\*/\s*class DCLogic\{\}\s*", "", js, count=1, flags=re.S)
    # Everything from this IIFE onward is the standalone-page bootstrap/shims.
    # Claude Design mounts Component itself and implements style-hover natively.
    js = re.sub(r"\n\(function\(\)\{.*\Z", "", js, count=1, flags=re.S)

    output = (
        '<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
        '<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
        + head.strip()
        + "\n</helmet>\n"
        + body.strip()
        + "\n<script>\n"
        + js.strip()
        + "\n</script>\n</x-dc>\n</body>\n</html>\n"
    )
    (ROOT / output_name).write_text(output, encoding="utf-8")
    print(output_name, len(output), "bytes")


convert("index.html", "app.js", "Precision Performance - ACTUAL.dc.html")
convert("terms.html", "app-terms.js", "Terms - ACTUAL.dc.html")
