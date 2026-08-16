from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "index.html"
OUTPUT = ROOT / "Cuadrado Official Website - ACTUAL.dc.html"

html = SOURCE.read_text(encoding="utf-8")
head = re.search(r"<head>(.*?)</head>", html, re.S).group(1)
body = re.search(r"<body>(.*?)</body>", html, re.S).group(1)

# Deployment-only browser policy and favicon are not needed inside Claude Design.
head = re.sub(r"\s*<meta http-equiv=\"Content-Security-Policy\"[^>]*>", "", head)
head = re.sub(r"\s*<link rel=\"icon\"[^>]*>", "", head)

# Remove Cloudflare's injected decoder and restore readable addresses for editing.
body = re.sub(
    r'<script data-cfasync="false" src="/cdn-cgi/scripts/[^\"]+"></script>',
    "",
    body,
)
body = re.sub(
    r'<a href="/cdn-cgi/l/email-protection" class="__cf_email__" data-cfemail="[^"]+">\[email&#160;protected\]</a>',
    '<a href="mailto:info@cuadradodeficonsulting.com">info@cuadradodeficonsulting.com</a>',
    body,
)
body = re.sub(
    r'<a href="/cdn-cgi/l/email-protection#[^"]+"([^>]*)><span class="__cf_email__" data-cfemail="[^"]+">\[email&#160;protected\]</span></a>',
    r'<a href="mailto:info@cuadradodeficonsulting.com"\1>info@cuadradodeficonsulting.com</a>',
    body,
)

# Keep the page's own JavaScript intact. The component marker lets Claude Design
# recognize this as an editable DC document; the visible page remains the source HTML.
component = """
<script>
class Component extends DCLogic {
  renderVals() { return {}; }
  componentDidMount() {}
}
</script>
"""

output = (
    '<!DOCTYPE html>\n<html>\n<head>\n<meta charset="utf-8">\n'
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n'
    '<script src="./support.js"></script>\n</head>\n<body>\n<x-dc>\n<helmet>\n'
    + head.strip()
    + "\n</helmet>\n"
    + body.strip()
    + component
    + "</x-dc>\n</body>\n</html>\n"
)

OUTPUT.write_text(output, encoding="utf-8")
print(OUTPUT.name, len(output), "bytes")
