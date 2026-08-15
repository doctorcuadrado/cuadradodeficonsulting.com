from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent
DEFAULT_INPUT = ROOT.parent / "Cuadrado Official Website.dc.html"


def required(pattern, text, label):
    match = re.search(pattern, text, re.S)
    if not match:
        raise SystemExit(f"No se encontró {label}; no se modificó la web.")
    return match.group(1)


def repair_precision_links(body):
    """Convert Claude Design/editor links into production routes."""
    body = body.replace(
        'href="Precision Performance.dc.html#consulta-inicial"',
        'href="/precision-performance/#consulta-inicial"',
    )

    def repair_anchor(match):
        anchor = match.group(0)
        if "Precision Performance" not in anchor:
            return anchor
        anchor = anchor.replace('href="#precision-performance-feature"', 'href="/precision-performance/"')
        anchor = re.sub(r'\s+onclick="[^"]*"', "", anchor)
        return anchor

    return re.sub(r'<a\s+[^>]*href="#precision-performance-feature"[^>]*>.*?</a>', repair_anchor, body)


def main(source=DEFAULT_INPUT):
    dc = Path(source).read_text(encoding="utf-8")
    current = (ROOT / "index.html").read_text(encoding="utf-8")

    helmet = required(r"<helmet>(.*?)</helmet>", dc, "<helmet>")
    edited_css = required(r"<style>(.*?)</style>", helmet, "los estilos")
    edited_js = required(r"<script>(.*?)</script>\s*$", helmet, "la lógica de la página")
    edited_body = required(
        r"</helmet>\s*(.*?)\s*<script type=\"text/x-dc\"",
        dc,
        "el contenido principal",
    )

    # Keep production policy, favicon, fonts and metadata from the deployed page.
    prod_head = required(r"<head>(.*?)</head>", current, "el head de producción")
    head_before_style = required(r"(.*?)<style>", prod_head, "el head antes de style")

    edited_body = repair_precision_links(edited_body)

    # Do not depend on the non-standard global `event` object for tab buttons.
    edited_body = re.sub(
        r'onclick="showTab\(\'([^\']+)\'\)"',
        lambda match: f'onclick="showTab(\'{match.group(1)}\', this)"',
        edited_body,
    )
    edited_js = edited_js.replace("function showTab(tabId) {", "function showTab(tabId, trigger) {")
    edited_js = edited_js.replace(
        "  event.target.classList.add('active');",
        "  if (trigger) trigger.classList.add('active');",
    )

    # style-hover is a Claude Design attribute. Give the new consultation CTA
    # a real web class and hover rule instead.
    edited_body = edited_body.replace(
        'style-hover="background:var(--gold); color:var(--navy);"',
        'class="initial-consultation-cta"',
    )
    edited_css += (
        "\n.initial-consultation-cta:hover{background:var(--gold)!important;"
        "color:var(--navy)!important;transform:translateY(-2px)}\n"
    )

    # Retain the short health disclaimer next to the flagship product CTA.
    disclaimer = (
        '<p class="flagship-disclaimer">Educational and performance-focused '
        'information only. Does not diagnose, treat, cure, or prevent disease.</p>'
    )
    if disclaimer not in edited_body:
        marker = re.search(r'(<a[^>]*class="[^"]*mh-flagship-cta[^"]*"[^>]*>.*?</a>)', edited_body, re.S)
        if not marker:
            raise SystemExit("No se encontró el CTA principal de Precision Performance.")
        edited_body = edited_body[: marker.end()] + "\n          " + disclaimer + edited_body[marker.end() :]

    # Deployment/editor guards.
    forbidden = ("<x-dc>", "<helmet>", "support.js", "text/x-dc", "style-hover=")
    if any(token in edited_body for token in forbidden):
        raise SystemExit("Quedó contenido exclusivo de Claude Design; no se modificó la web.")

    output = (
        "<!DOCTYPE html>\n<html lang=\"en\">\n<head>"
        + head_before_style.strip()
        + "\n<style>\n"
        + edited_css.strip()
        + "\n</style>\n</head>\n<body>\n"
        + edited_body.strip()
        + "\n<script>\n"
        + edited_js.strip()
        + "\n</script>\n</body>\n</html>\n"
    )
    output = "\n".join(line.rstrip() for line in output.splitlines()) + "\n"

    expected = {
        "Precision Performance": 'href="/precision-performance/"',
        "consulta inicial": 'href="/precision-performance/#consulta-inicial"',
        "precio de consulta": "$150",
        "correo": "info@cuadradodeficonsulting.com",
        "CSP": "Content-Security-Policy",
        "aviso sanitario": "Does not diagnose, treat, cure, or prevent disease",
        "frontera pública": "No PHI/ePHI",
    }
    missing = [name for name, token in expected.items() if token not in output]
    if missing:
        raise SystemExit("Faltan elementos críticos: " + ", ".join(missing))
    if "Precision Performance.dc.html" in output:
        raise SystemExit("Quedó un enlace a un archivo de editor.")
    if "formspree.io" in output or re.search(r"fetch\s*\(\s*['\"]https?://", output):
        raise SystemExit("La edición intenta reintroducir un endpoint externo prohibido.")

    normalized_dc = "\n".join(line.rstrip() for line in dc.splitlines()) + "\n"
    (ROOT / "index.html").write_text(output, encoding="utf-8")
    (ROOT / "Cuadrado Official Website - ACTUAL.dc.html").write_text(normalized_dc, encoding="utf-8")
    print("Integrado:", Path(source).name)
    print("index.html:", len(output), "bytes")


if __name__ == "__main__":
    import sys
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT)
