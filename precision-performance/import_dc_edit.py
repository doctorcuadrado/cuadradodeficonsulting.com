from pathlib import Path
import html
import re


ROOT = Path(__file__).resolve().parent
REPO = ROOT.parent
DEFAULT_INPUT = REPO.parent / "Precision Performance.dc-2.html"


def required(pattern, text, label):
    match = re.search(pattern, text, re.S)
    if not match:
        raise SystemExit(f"No se encontró {label}; no se modificó la web.")
    return match.group(1)


def simplify_faq(body):
    """Keep only the approved FAQ items and show them in one list."""
    def balanced_div(text, start):
        depth = 0
        for match in re.finditer(r"<div\b[^>]*>|</div>", text[start:], re.I):
            token = match.group(0).lower()
            depth += -1 if token.startswith("</") else 1
            if depth == 0:
                return start, start + match.end()
        raise SystemExit("Se encontró un bloque FAQ sin cierre balanceado.")

    def item_bounds(text, faq_id):
        marker = text.find(f'id="faq-q-{faq_id}"')
        if marker < 0:
            raise SystemExit(f"No se encontró FAQ {faq_id}.")
        start = text.rfind('<div data-faq-item=""', 0, marker)
        if start < 0:
            raise SystemExit(f"No se encontró el inicio de FAQ {faq_id}.")
        return balanced_div(text, start)

    remove_ids = ("03", "04", "06", "09", "10", "11")
    for faq_id in remove_ids:
        if f'id="faq-q-{faq_id}"' not in body:
            continue
        start, end = item_bounds(body, faq_id)
        body = body[:start] + body[end:]

    # Move the sole remaining secondary question (13) into the main list, then
    # remove the now-unnecessary "see more" control and wrapper.
    q13_start, q13_end = item_bounds(body, "13")
    q13 = body[q13_start:q13_end]
    more_marker = body.find('data-faq-more-toggle=""')
    if more_marker < 0:
        return body
    more_start = body.rfind('<div style="margin-top:4px">', 0, more_marker)
    if more_start < 0:
        raise SystemExit("No se encontró el inicio del bloque secundario de FAQ.")
    more_start, more_end = balanced_div(body, more_start)
    body = body[:more_start] + body[more_end:]

    main_marker = body.find('<div data-faq="" style="display:flex;flex-direction:column;gap:0">')
    if main_marker < 0:
        raise SystemExit("No se encontró la lista principal de FAQ.")
    main_start, main_end = balanced_div(body, main_marker)
    main_close = body.rfind("</div>", main_start, main_end)
    body = body[:main_close] + "  " + q13 + "\n    " + body[main_close:]
    return body


def main(source=DEFAULT_INPUT):
    dc = Path(source).read_text(encoding="utf-8")
    current_html = (ROOT / "index.html").read_text(encoding="utf-8")
    current_js = (ROOT / "assets/app.js").read_text(encoding="utf-8")

    helmet = required(r"<helmet>(.*?)</helmet>", dc, "<helmet>")
    edited_css = required(r"<style>(.*?)</style>", helmet, "los estilos")
    edited_css = re.sub(
        r"^\.pp-faq-panel \[data-faq-more-toggle\]\{[^\n]*\}\s*",
        "",
        edited_css,
        flags=re.M,
    )
    edited_body = required(r"</helmet>\s*(.*?)\s*<script type=\"text/x-dc\"", dc, "el contenido")
    edited_body = simplify_faq(edited_body)
    component = required(
        r'<script type="text/x-dc"[^>]*>\s*(class Component extends DCLogic.*)\s*</script>',
        dc,
        "la lógica Component",
    )
    component = re.sub(
        r"\n\s*const moreToggle = root\.querySelector\('\[data-faq-more-toggle\]'\);.*?\n\s*}\n\n",
        "\n\n",
        component,
        count=1,
        flags=re.S,
    )

    # Preserve the production metadata, local font declarations and CSP.
    prod_head = required(r"<head>(.*?)</head>", current_html, "el head de producción")
    head_before_style = required(r"(.*?)<style>", prod_head, "el head antes de style")
    current_css = required(r"<style>(.*?)</style>", prod_head, "los estilos de producción")
    local_fonts = "\n".join(re.findall(r"@font-face\{.*?\}\s*", current_css, re.S))

    # image-slot is an editor-only component. Without an exported image asset,
    # deploy an honest placeholder instead of a broken custom element.
    edited_body = re.sub(
        r'<image-slot id="founder-portrait"[^>]*></image-slot>',
        '<div data-founder-portrait-placeholder="" role="img" '
        'aria-label="Foto del fundador pendiente" '
        'style="width:100%;height:100%;display:grid;place-items:center;'
        'background:linear-gradient(165deg,#111722,#10131a 55%,#100d0b);">'
        '<span style="font-family:ui-monospace,Menlo,monospace;font-size:11px;'
        'letter-spacing:.05em;color:#697483">[ retrato del fundador ]</span></div>',
        edited_body,
    )
    if "<image-slot" in edited_body:
        raise SystemExit("Quedó un image-slot sin convertir; no se modificó la web.")

    bootstrap = required(r"(\(function\(\)\{.*\}\)\(\);)\s*$", current_js, "el bootstrap web")
    output_js = (
        "/* DCLogic is the Claude Design base class; standalone it only needs to exist. */\n"
        "class DCLogic{}\n\n"
        + component.strip()
        + "\n\n/* Standalone bootstrap: mount the Claude Design component and style-hover. */\n"
        + bootstrap.strip()
        + "\n"
    )

    output_html = (
        "<!doctype html>\n<html lang=\"es\">\n<head>"
        + head_before_style.strip()
        + "\n<style>\n"
        + local_fonts
        + "\n"
        + edited_css.strip()
        + "\n</style>\n</head>\n<body>\n"
        + edited_body.strip()
        + '\n<script src="assets/app.js" defer></script>\n</body>\n</html>\n'
    )

    # Guard the key production behavior before writing either file.
    expected = {
        "precio": "$1,795",
        "formulario": 'id="solicitar"',
        "correo": "info@cuadradodeficonsulting.com",
        "programa": 'id="programa"',
        "consulta inicial": "Consulta inicial · $150",
    }
    missing = [name for name, token in expected.items() if token not in output_html]
    if missing:
        raise SystemExit("Faltan elementos críticos: " + ", ".join(missing))
    if "formspree.io" in output_js or re.search(r"fetch\s*\(\s*['\"]https?://", output_js):
        raise SystemExit("La edición intenta reintroducir un endpoint externo prohibido para bienestar.")
    if "window.location.href = mailtoHref" in output_js or "data-eval-mailto" in output_html:
        raise SystemExit("La edición intenta reintroducir un fallback mailto en el formulario.")
    if "No compartas datos genéticos" not in output_html:
        raise SystemExit("Falta el aviso público que prohíbe enviar ePHI.")

    dc_with_current_body = re.sub(
        r'(</helmet>\s*).*?(\s*<script type="text/x-dc")',
        lambda match: match.group(1) + edited_body.strip() + match.group(2),
        dc,
        count=1,
        flags=re.S,
    )
    dc_with_current_body = re.sub(
        r"(<helmet>.*?<style>).*?(</style>)",
        lambda match: match.group(1) + edited_css + match.group(2),
        dc_with_current_body,
        count=1,
        flags=re.S,
    )
    dc_with_current_body = re.sub(
        r'(<script type="text/x-dc"[^>]*>)\s*class Component extends DCLogic.*?(</script>)',
        lambda match: match.group(1) + "\n" + component.strip() + "\n" + match.group(2),
        dc_with_current_body,
        count=1,
        flags=re.S,
    )
    normalized_dc = "\n".join(line.rstrip() for line in dc_with_current_body.splitlines()) + "\n"
    (ROOT / "index.html").write_text(output_html, encoding="utf-8")
    (ROOT / "assets/app.js").write_text(output_js, encoding="utf-8")
    (ROOT / "Precision Performance - ACTUAL.dc.html").write_text(normalized_dc, encoding="utf-8")
    print("Integrado:", Path(source).name)
    print("index.html:", len(output_html), "bytes")
    print("assets/app.js:", len(output_js), "bytes")


if __name__ == "__main__":
    import sys
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT)
