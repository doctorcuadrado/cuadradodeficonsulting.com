#!/usr/bin/env python3
"""Validate the static site's HTML structure and local resources."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
PAGES = tuple(
    path for path in ROOT.rglob("*.html")
    if not path.name.endswith(".dc.html") and ".git" not in path.parts
)
SKIP_SCHEMES = ("http:", "https:", "mailto:", "tel:", "data:", "javascript:")


class PageParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.ids: list[str] = []
        self.references: list[tuple[str, str]] = []

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        values = dict(attrs)
        if values.get("id"):
            self.ids.append(values["id"] or "")
        for name in ("href", "src"):
            value = values.get(name)
            if value:
                self.references.append((name, value.strip()))


def resolve_reference(page: Path, value: str) -> tuple[Path | None, str]:
    parsed = urlsplit(value)
    if not value or value.startswith(SKIP_SCHEMES) or value.startswith("//"):
        return None, parsed.fragment
    path_text = unquote(parsed.path)
    if not path_text:
        return page, parsed.fragment
    candidate = ROOT / path_text.lstrip("/") if path_text.startswith("/") else page.parent / path_text
    candidate = candidate.resolve()
    if candidate.is_dir():
        candidate /= "index.html"
    return candidate, parsed.fragment


def parse_page(path: Path) -> PageParser:
    parser = PageParser()
    parser.feed(path.read_text(encoding="utf-8"))
    return parser


def main() -> int:
    errors: list[str] = []
    parsed_pages: dict[Path, PageParser] = {}

    for page in PAGES:
        if not page.is_file():
            errors.append(f"Falta la página: {page.relative_to(ROOT)}")
            continue
        parser = parse_page(page)
        parsed_pages[page.resolve()] = parser
        duplicates = sorted({item for item in parser.ids if parser.ids.count(item) > 1})
        for duplicate in duplicates:
            errors.append(f"ID duplicado en {page.relative_to(ROOT)}: #{duplicate}")

    for page, parser in parsed_pages.items():
        for attribute, value in parser.references:
            target, fragment = resolve_reference(page, value)
            if target is None:
                continue
            try:
                relative_target = target.relative_to(ROOT)
            except ValueError:
                errors.append(f"Referencia fuera del sitio en {page.relative_to(ROOT)}: {value}")
                continue
            if not target.exists():
                errors.append(
                    f"Recurso inexistente desde {page.relative_to(ROOT)} ({attribute}): {relative_target}"
                )
                continue
            if fragment and target.suffix.lower() in {".html", ".htm"}:
                target_parser = parsed_pages.get(target.resolve())
                if target_parser is None:
                    target_parser = parse_page(target)
                    parsed_pages[target.resolve()] = target_parser
                if fragment not in target_parser.ids:
                    errors.append(
                        f"Ancla inexistente desde {page.relative_to(ROOT)}: {relative_target}#{fragment}"
                    )

    data_path = ROOT / "precision-wellness" / "data" / "platform-data.js"
    data_source = data_path.read_text(encoding="utf-8") if data_path.is_file() else ""
    marker_lines = [line for line in data_source.splitlines() if line.lstrip().startswith("marker(")]
    registry_snps = [re.findall(r"rs\d+", line)[0] for line in marker_lines if re.findall(r"rs\d+", line)]
    if len(registry_snps) != 77 or len(set(registry_snps)) != 77:
        errors.append(
            f"El registro genético debe contener 77 SNP únicos; encontrados {len(registry_snps)} registros y {len(set(registry_snps))} SNP únicos."
        )
    referenced_snps = set(re.findall(r"rs\d+", data_source))
    unknown_snps = sorted(referenced_snps - set(registry_snps))
    if unknown_snps:
        errors.append("SNP fuera del registro autorizado: " + ", ".join(unknown_snps))
    if sum("marker('HLA'" in line for line in marker_lines) != 6:
        errors.append("El algoritmo HLA debe conservar exactamente seis marcadores.")
    if not any("Intergenic marker" in line and "rs12272004" in line and "marker('Intergenic marker',''" in line for line in marker_lines):
        errors.append("rs12272004 debe permanecer intergénico y sin gen canónico asignado.")
    if "markerIds:[]" not in data_source:
        errors.append("Precision Pharmacogenomics debe permanecer sin marcadores del panel nutrigenómico actual.")

    wellness_pages = [page for page in PAGES if "precision-wellness" in page.parts]
    for page in wellness_pages:
        source = page.read_text(encoding="utf-8")
        if re.search(r"\sstyle=", source, re.I):
            errors.append(f"Estilo inline incompatible con la CSP de Precision Wellness: {page.relative_to(ROOT)}")
        if re.search(r"sample[ _-]?id|sample number|número de muestra", source, re.I):
            errors.append(f"Posible identificador personal en página pública: {page.relative_to(ROOT)}")

    deployed_sources = "\n".join(page.read_text(encoding="utf-8") for page in PAGES)
    if re.search(r"\bCOL1A1\b", deployed_sources):
        errors.append("COL1A1 no pertenece al registro autorizado y no debe mostrarse públicamente.")

    required_docs = (
        "GENETIC_MARKERS.md",
        "PROGRAM_GENETIC_MAPPING.md",
        "SCIENTIFIC_COPY_RULES.md",
        "CHANGELOG_PRECISION_WELLNESS.md",
    )
    for filename in required_docs:
        if not (ROOT / filename).is_file():
            errors.append(f"Falta el documento científico requerido: {filename}")

    delivery_path = ROOT / "assets" / "contact-delivery.js"
    delivery_source = delivery_path.read_text(encoding="utf-8") if delivery_path.is_file() else ""
    root_source = (ROOT / "index.html").read_text(encoding="utf-8")
    performance_source = (ROOT / "precision-performance" / "index.html").read_text(encoding="utf-8")
    performance_js = (ROOT / "precision-performance" / "assets" / "app.js").read_text(encoding="utf-8")
    ecosystem_js = (ROOT / "precision-wellness" / "assets" / "ecosystem.js").read_text(encoding="utf-8")
    detail_js = (ROOT / "precision-wellness" / "assets" / "program-detail.js").read_text(encoding="utf-8")
    headers_source = (ROOT / "_headers").read_text(encoding="utf-8")
    inbox = "info@cuadradodeficonsulting.com"
    if not delivery_source:
        errors.append("Falta el módulo compartido de entrega de formularios.")
    elif "https://formsubmit.co/ajax/" not in delivery_source or inbox not in delivery_source:
        errors.append("El módulo de formularios debe entregar únicamente al correo corporativo configurado.")
    if 'src="assets/contact-delivery.js"' not in root_source:
        errors.append("El formulario institucional no carga el módulo de entrega corporativa.")
    if 'src="../assets/contact-delivery.js"' not in performance_source:
        errors.append("Precision Performance no carga el módulo de entrega corporativa.")
    if "delivery.submit" not in root_source or "delivery.submit" not in performance_js:
        errors.append("Todos los formularios públicos deben intentar entrega directa al correo corporativo.")
    forbidden_performance_fallbacks = (
        "mailtoHref",
        "window.location.href = mailto",
        "delivery.mailto(",
        "data-eval-mailto",
        "data-eval-email-fallback",
    )
    for token in forbidden_performance_fallbacks:
        if token in performance_source + performance_js:
            errors.append(f"Precision Performance no debe usar fallback de correo: {token}")
    required_performance_form_tokens = (
        "Nueva solicitud — Consulta inicial · $150 — ",
        "Nueva solicitud recibida desde Precision Performance™",
        "Tipo: Consulta inicial",
        "Precio: $150",
        "Fecha: ",
        "Hora: ",
        "Origen: Precision Performance™",
        "https://cuadradodeficonsulting.com/precision-performance/",
        "Enviando solicitud…",
        "No pudimos enviar tu solicitud en este momento. Inténtalo nuevamente.",
        "Hemos recibido tu solicitud.",
        "Nuestro equipo estará en contacto contigo próximamente.",
        'name="website"',
    )
    combined_performance_form = performance_source + performance_js
    for token in required_performance_form_tokens:
        if token not in combined_performance_form:
            errors.append(f"Falta un requisito del formulario de consulta inicial: {token}")
    submit_position = performance_js.find("await delivery.submit")
    success_position = performance_js.find("showStep(2)", submit_position)
    if submit_position < 0 or success_position < submit_position:
        errors.append("El estado de éxito de Precision Performance debe ocurrir después de confirmar el POST.")
    if "https://formsubmit.co" not in root_source or "https://formsubmit.co" not in performance_source:
        errors.append("La CSP de los formularios debe autorizar el procesador de entrega configurado.")
    if "https://formsubmit.co" not in headers_source:
        errors.append("Las cabeceras de producción deben autorizar el procesador de formularios configurado.")
    if "contact@cuadradodefi.com" in deployed_sources:
        errors.append("Se detectó una dirección de contacto anterior; todo debe usar el buzón corporativo.")
    if "mailto:info@cuadradodeficonsulting.com?subject=Precision%20Pharmacogenomics" in detail_js + ecosystem_js:
        errors.append("Pharmacogenomics debe utilizar el formulario central, no un mailto aislado.")

    if errors:
        print("Validación fallida:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(
        f"Sitio válido: {len(PAGES)} páginas y {len(registry_snps)} marcadores autorizados; "
        "enlaces, recursos, formularios, IDs y controles científicos verificados."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
