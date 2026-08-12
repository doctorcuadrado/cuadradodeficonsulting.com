#!/usr/bin/env python3
"""Validate the static site's HTML structure and local resources."""

from __future__ import annotations

from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import sys


ROOT = Path(__file__).resolve().parents[1]
PAGES = (
    ROOT / "index.html",
    ROOT / "precision-performance" / "index.html",
    ROOT / "precision-performance" / "terms.html",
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

    if errors:
        print("Validación fallida:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Sitio válido: {len(PAGES)} páginas, enlaces locales, recursos e IDs verificados.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
