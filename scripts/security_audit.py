#!/usr/bin/env python3
"""Fail CI when the public site crosses the documented no-ePHI boundary.

This is a preventive repository check, not a HIPAA certification or substitute
for the organization-wide risk analysis required by the Security Rule.
"""

from __future__ import annotations

from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
DEPLOYED_HTML = tuple(
    path for path in ROOT.rglob("*.html")
    if not path.name.endswith(".dc.html") and ".git" not in path.parts
)
PROGRAM_SURFACES = tuple((ROOT / "precision-wellness" / "programs").rglob("*.html"))
WELLNESS_SURFACES = (
    ROOT / "assets" / "contact-delivery.js",
    ROOT / "precision-performance" / "index.html",
    ROOT / "precision-performance" / "assets" / "app.js",
    ROOT / "precision-wellness" / "index.html",
    ROOT / "precision-wellness" / "program" / "index.html",
    ROOT / "precision-wellness" / "science" / "index.html",
    ROOT / "precision-wellness" / "pharmaceutical-services" / "index.html",
    ROOT / "precision-wellness" / "assets" / "ecosystem.js",
    ROOT / "precision-wellness" / "assets" / "program-data.js",
    ROOT / "precision-wellness" / "assets" / "program-detail.js",
) + PROGRAM_SURFACES
PUBLIC_CODE = DEPLOYED_HTML + tuple(
    path for path in ROOT.rglob("*.js")
    if ".git" not in path.parts and not path.name.endswith(".dc.js")
)

TRACKER_PATTERNS = (
    r"googletagmanager\.com", r"google-analytics\.com", r"\bgtag\s*\(",
    r"connect\.facebook\.net", r"fbq\s*\(", r"hotjar", r"fullstory",
    r"posthog", r"segment\.com", r"mixpanel", r"clarity\.ms",
)
SECRET_PATTERNS = (
    ("private key", r"-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----"),
    ("AWS access key", r"\bAKIA[0-9A-Z]{16}\b"),
    ("GitHub token", r"\bgh[pousr]_[A-Za-z0-9_]{30,}\b"),
    ("Slack token", r"\bxox[baprs]-[A-Za-z0-9-]{10,}\b"),
)
REQUIRED_SECURITY_FILES = (
    "SECURITY.md",
    "security/README.md",
    "security/ARCHITECTURE.md",
    "security/HIPAA_CONTROL_MATRIX.md",
    "security/RISK_REGISTER.md",
    "security/OPERATING_CONTROLS.md",
    "security/INCIDENT_RESPONSE.md",
    "security/VENDOR_BAA_REGISTER.md",
    "security/IMPLEMENTATION_CHECKLIST.md",
    ".well-known/security.txt",
)


def source(path: Path) -> str:
    return path.read_text(encoding="utf-8") if path.is_file() else ""


def main() -> int:
    errors: list[str] = []

    for relative in REQUIRED_SECURITY_FILES:
        if not (ROOT / relative).is_file():
            errors.append(f"Falta el control/documento requerido: {relative}")

    for path in WELLNESS_SURFACES:
        if not path.is_file():
            errors.append(f"Falta superficie de bienestar esperada: {path.relative_to(ROOT)}")
            continue
        text = source(path)
        relative = path.relative_to(ROOT)
        forbidden = {
            "endpoint Formspree": r"formspree\.io",
            "almacenamiento local": r"\b(?:localStorage|sessionStorage|indexedDB)\b",
            "carga de archivos": r"<input[^>]+type=[\"']file[\"']",
            "formulario de texto libre": r"<textarea\b",
            "envío externo programático": r"\bfetch\s*\(\s*[\"']https?://",
        }
        for label, pattern in forbidden.items():
            if re.search(pattern, text, re.I):
                errors.append(f"{label} prohibido en superficie de bienestar: {relative}")
        for pattern in TRACKER_PATTERNS:
            if re.search(pattern, text, re.I):
                errors.append(f"Tracker prohibido en superficie de bienestar: {relative} ({pattern})")

    pp_html = source(ROOT / "precision-performance" / "index.html")
    if "Canal público solo para coordinación" not in pp_html or "No compartas datos genéticos" not in pp_html:
        errors.append("Precision Performance debe mostrar el aviso explícito de no recopilar ePHI.")
    if "frame-ancestors 'none'" not in pp_html:
        errors.append("La CSP de Precision Performance debe impedir frame ancestors.")

    root_html = source(ROOT / "index.html")
    if "<textarea" in root_html and "No PHI/ePHI" not in root_html:
        errors.append("Todo texto libre del sitio corporativo debe mostrar el aviso No PHI/ePHI.")

    form_delivery = source(ROOT / "assets" / "contact-delivery.js")
    if "https://formsubmit.co/ajax/" not in form_delivery:
        errors.append("Falta el endpoint aprobado para entrega de formularios públicos.")
    if "info@cuadradodeficonsulting.com" not in form_delivery:
        errors.append("El endpoint de formularios debe usar el buzón corporativo aprobado.")
    if re.search(r"patient|diagnos|genetic|laborator|medication|sample[_ -]?id", form_delivery, re.I):
        errors.append("El módulo de entrega pública no debe definir campos clínicos o genéticos.")

    deployed_text = "\n".join(source(path) for path in PUBLIC_CODE)
    if re.search(r"formspree\.io", deployed_text, re.I):
        errors.append("El código desplegado no debe enviar datos a Formspree.")
    for pattern in TRACKER_PATTERNS:
        if re.search(pattern, deployed_text, re.I):
            errors.append(f"Tracker de terceros detectado en código público: {pattern}")
    for label, pattern in SECRET_PATTERNS:
        if re.search(pattern, deployed_text):
            errors.append(f"Posible secreto público detectado ({label}).")

    headers = source(ROOT / "_headers")
    for directive in (
        "Strict-Transport-Security", "X-Content-Type-Options", "Referrer-Policy",
        "Permissions-Policy", "Content-Security-Policy", "frame-ancestors 'none'",
    ):
        if directive not in headers:
            errors.append(f"Falta cabecera defensiva documentada: {directive}")
    if "formspree.io" in headers:
        errors.append("La política de seguridad no debe autorizar Formspree.")

    prohibited_dirs = {"ephi", "phi", "patient-data", "client-records", "secure-data"}
    for path in ROOT.rglob("*"):
        if path.is_file() and prohibited_dirs.intersection(part.lower() for part in path.parts):
            errors.append(f"Archivo prohibido bajo directorio sensible: {path.relative_to(ROOT)}")

    if errors:
        print("Auditoría de frontera HIPAA fallida:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(
        f"Frontera pública válida: {len(DEPLOYED_HTML)} páginas con entrega de coordinación limitada, "
        "sin trackers, cargas de archivos ni almacenamiento ePHI en superficies de bienestar."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
