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


def main(source=DEFAULT_INPUT):
    dc = Path(source).read_text(encoding="utf-8")
    current_html = (ROOT / "index.html").read_text(encoding="utf-8")
    current_js = (ROOT / "assets/app.js").read_text(encoding="utf-8")

    helmet = required(r"<helmet>(.*?)</helmet>", dc, "<helmet>")
    edited_css = required(r"<style>(.*?)</style>", helmet, "los estilos")
    edited_body = required(r"</helmet>\s*(.*?)\s*<script type=\"text/x-dc\"", dc, "el contenido")
    component = required(
        r'<script type="text/x-dc"[^>]*>\s*(class Component extends DCLogic.*)\s*</script>',
        dc,
        "la lógica Component",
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
        "términos": 'href="terms.html"',
        "programa": 'id="programa"',
    }
    missing = [name for name, token in expected.items() if token not in output_html]
    if missing:
        raise SystemExit("Faltan elementos críticos: " + ", ".join(missing))

    (ROOT / "index.html").write_text(output_html, encoding="utf-8")
    (ROOT / "assets/app.js").write_text(output_js, encoding="utf-8")
    (ROOT / "Precision Performance - ACTUAL.dc.html").write_text(dc, encoding="utf-8")
    print("Integrado:", Path(source).name)
    print("index.html:", len(output_html), "bytes")
    print("assets/app.js:", len(output_js), "bytes")


if __name__ == "__main__":
    import sys
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_INPUT)
