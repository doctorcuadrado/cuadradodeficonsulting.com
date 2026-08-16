#!/usr/bin/env python3
"""Validate the public Precision Wellness Explore Insights system."""

from __future__ import annotations

import json
from pathlib import Path
import re
import shutil
import subprocess
import sys


ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "precision-wellness" / "data" / "platform-data.js"
PROGRAM_ROOT = ROOT / "precision-wellness" / "programs"

EXPECTED = {
    "performance": "rs11645428 rs601338 rs2266633 rs10741657 rs2282679 rs4680 rs1801133 rs2236225 rs12325817 rs7041 rs4588 rs17342717 rs1800562 rs1799945 rs4820268 rs7385804 rs3811647 rs5751876 rs2472300 rs12255372 rs4343 rs174547 rs1800588 rs9939609 rs1042713 rs1800592 rs7903146 rs5082 rs1801282 rs1761667 rs5400 rs17782313 rs6265 rs2470158 rs12405556 rs1815739 rs1572312 rs4994 rs12594956 rs1695 rs8192678 rs2707466 rs12722 rs11144134".split(),
    "woman": "rs11645428 rs601338 rs2266633 rs10741657 rs2282679 rs4680 rs1801133 rs2236225 rs12325817 rs7041 rs4588 rs17342717 rs1800562 rs1799945 rs4820268 rs7385804 rs3811647 rs2472300 rs12255372 rs4343 rs174547 rs1800588 rs9939609 rs1042713 rs1800592 rs7903146 rs5082 rs1801282 rs1761667 rs5400 rs17782313 rs1695 rs2707466 rs17300539 rs1801260 rs11708067 rs2943641 rs11144134 rs11126936 rs12272004 rs17366568 rs1800795 rs4880 rs1799983 rs1051168 rs743572 rs10046 rs1056836 rs1902023 rs1805087 rs1801394 rs1801131".split(),
    "longevity": "rs11645428 rs601338 rs2266633 rs10741657 rs2282679 rs4680 rs1801133 rs2236225 rs12325817 rs7041 rs4588 rs17342717 rs1800562 rs1799945 rs4820268 rs7385804 rs3811647 rs2472300 rs12255372 rs4343 rs174547 rs1800588 rs9939609 rs1042713 rs1800592 rs7903146 rs5082 rs1801282 rs1572312 rs1695 rs8192678 rs2707466 rs17300539 rs1801260 rs671 rs662799 rs6544713 rs1883025 rs10889353 rs11708067 rs2943641 rs11144134 rs11126936 rs4244372 rs12272004 rs17366568 rs1800795 rs4880 rs1799983 rs1051168 rs1801131".split(),
    "metabolic": "rs2472300 rs12255372 rs4343 rs174547 rs1800588 rs9939609 rs1042713 rs1800592 rs7903146 rs5082 rs1801282 rs1761667 rs5400 rs17782313 rs17300539 rs1801260 rs662799 rs6544713 rs1883025 rs10889353 rs11708067 rs2943641 rs11144134 rs4244372 rs17366568 rs1800795 rs1051168".split(),
    "nutrients": "rs11645428 rs601338 rs2266633 rs10741657 rs2282679 rs4680 rs1801133 rs2236225 rs12325817 rs7041 rs4588 rs17342717 rs1800562 rs1799945 rs4820268 rs7385804 rs3811647 rs4988235 rs12255372 rs174547 rs11144134 rs11126936 rs4244372 rs12272004".split(),
    "sleep-recovery": "rs4680 rs5751876 rs2472300 rs174547 rs6265 rs1815739 rs12594956 rs1695 rs8192678 rs2707466 rs12722 rs1801260 rs1799750 rs3025058 rs1800795 rs4880".split(),
    "cardiometabolic": "rs1801133 rs2472300 rs12255372 rs4343 rs174547 rs1800588 rs9939609 rs1042713 rs1800592 rs7903146 rs5082 rs1801282 rs17300539 rs1801260 rs662799 rs6544713 rs1883025 rs10889353 rs11708067 rs2943641 rs17366568 rs1800795 rs4880 rs1799983 rs1805087 rs1801394".split(),
    "digestive": "rs601338 rs4988235 rs2395182 rs7775228 rs2187668 rs4639334 rs7454108 rs4713586 rs4244372".split(),
}


def load_data() -> dict:
    node = shutil.which("node")
    if node:
        script = f"global.window={{}}; require({json.dumps(str(DATA_FILE))}); console.log(JSON.stringify(window.PWI_DATA));"
        result = subprocess.run([node, "-e", script], check=True, capture_output=True, text=True)
        return json.loads(result.stdout)
    jsc = shutil.which("jsc") or "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    result = subprocess.run(
        [jsc, "-e", "var window={};", str(DATA_FILE), "-e", "print(JSON.stringify(window.PWI_DATA));"],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(result.stdout)


def main() -> int:
    errors: list[str] = []
    data = load_data()
    markers = data["geneticMarkersData"]
    programs = {program["id"]: program for program in data["programsData"]}
    markers_by_id = {marker["id"]: marker for marker in markers}
    rsids = [marker["snp"] for marker in markers]

    if len(markers) != 77 or len(set(rsids)) != 77:
        errors.append(f"Master registry: expected 77 unique rsIDs; found {len(markers)} entries / {len(set(rsids))} unique.")
    for field in ("insight", "sourceCategory", "evidenceClass", "contexts"):
        if any(field not in marker for marker in markers):
            errors.append(f"Master registry field missing: {field}")

    for program_id, expected_snps in EXPECTED.items():
        program = programs.get(program_id)
        if not program:
            errors.append(f"Missing program configuration: {program_id}")
            continue
        unknown_ids = [marker_id for marker_id in program["markerIds"] if marker_id not in markers_by_id]
        if unknown_ids:
            errors.append(f"{program_id}: unknown marker IDs: {', '.join(unknown_ids)}")
            continue
        actual = [markers_by_id[marker_id]["snp"] for marker_id in program["markerIds"]]
        if len(actual) != len(set(actual)):
            errors.append(f"{program_id}: duplicate marker references detected.")
        if actual != expected_snps:
            missing = sorted(set(expected_snps) - set(actual))
            extra = sorted(set(actual) - set(expected_snps))
            errors.append(f"{program_id}: canonical subset mismatch; missing={missing}; extra={extra}")
        if program.get("expectedCount") != len(expected_snps):
            errors.append(f"{program_id}: expectedCount metadata mismatch.")

        route = PROGRAM_ROOT / f"precision-{program_id}" / "index.html"
        if not route.is_file():
            errors.append(f"Missing Explore Insights route: {route.relative_to(ROOT)}")
        else:
            source = route.read_text(encoding="utf-8")
            for required in (
                f'data-program="{program_id}"',
                '<meta name="description"',
                '<meta property="og:title"',
                '<meta property="og:description"',
                '<link rel="canonical"',
                'program-detail.css',
                'program-detail.js',
            ):
                if required not in source:
                    errors.append(f"{route.relative_to(ROOT)} missing: {required}")

    pgx = programs.get("pharmacogenomics", {})
    if pgx.get("markerIds") != [] or pgx.get("requiresSeparatePanel") is not True:
        errors.append("Precision Pharmacogenomics must have no H77 markers and requiresSeparatePanel=true.")
    pgx_route = PROGRAM_ROOT / "precision-pharmacogenomics" / "index.html"
    if not pgx_route.is_file():
        errors.append("Missing Precision Pharmacogenomics Explore Insights route.")

    shared_files = (
        ROOT / "precision-wellness" / "assets" / "program-data.js",
        ROOT / "precision-wellness" / "assets" / "program-detail.js",
        ROOT / "precision-wellness" / "assets" / "program-detail.css",
    )
    for path in shared_files:
        if not path.is_file():
            errors.append(f"Missing shared Explore Insights asset: {path.relative_to(ROOT)}")

    detail_renderer = (ROOT / "precision-wellness" / "assets" / "program-detail.js").read_text(encoding="utf-8")
    detail_styles = (ROOT / "precision-wellness" / "assets" / "program-detail.css").read_text(encoding="utf-8")
    public_renderer = (ROOT / "precision-wellness" / "assets" / "ecosystem.js").read_text(encoding="utf-8")
    public_science = (ROOT / "precision-wellness" / "science" / "index.html").read_text(encoding="utf-8")
    for prohibited in ("marker.displayGene", "marker.snp", "marker.gene", "marker.canonicalGene"):
        if prohibited in detail_renderer or prohibited in public_renderer:
            errors.append(f"Public renderer exposes a program identifier field: {prohibited}")
    for prohibited in ("Gene Explorer", "gene or SNP", "program-filter", "View all "):
        if prohibited in public_science:
            errors.append(f"Public science page exposes the former marker explorer: {prohibited}")
    for route in PROGRAM_ROOT.glob("precision-*/index.html"):
        route_source = route.read_text(encoding="utf-8")
        if "relevant genetic markers" in route_source:
            errors.append(f"Public route reveals its exact marker count: {route.relative_to(ROOT)}")
    if "after enrollment" not in detail_renderer or "Program-specific gene and rsID inventory" not in detail_renderer:
        errors.append("Private post-enrollment deliverable language is missing from the Explore Insights renderer.")
    performance_landing = (ROOT / "precision-performance" / "index.html").read_text(encoding="utf-8")
    if re.search(r"\brs\d{3,}\b", performance_landing, flags=re.IGNORECASE):
        errors.append("Precision Performance landing still exposes an exact rsID.")
    if "Identificadores incluidos tras inscripción" not in performance_landing:
        errors.append("Precision Performance private-analysis replacement copy is missing.")
    for responsive_rule in (
        "@media(max-width:1024px)",
        "@media(max-width:768px)",
        "@media(max-width:640px)",
        ".decision-grid{grid-template-columns:1fr}",
        ".unlock-panel{grid-template-columns:1fr}",
        ".detail-button{width:100%}",
    ):
        if responsive_rule not in detail_styles:
            errors.append(f"Missing responsive Explore Insights rule: {responsive_rule}")

    ecosystem = public_renderer
    if "programs/precision-" not in ecosystem or "Explore Insights" not in ecosystem:
        errors.append("Precision Wellness hub is not connected to the new Explore Insights routes.")

    deployed = "\n".join(path.read_text(encoding="utf-8") for path in ROOT.rglob("*") if path.is_file() and path.suffix in {".html", ".js"} and ".git" not in path.parts)
    for prohibited in ("cuadradodeficonsulting.com" + "-main", "file:" + "///Users/", "77 genes", "type=\"file\"", "type='file'", "localStorage", "sessionStorage", "indexedDB"):
        if prohibited in deployed:
            errors.append(f"Prohibited public reference or capability: {prohibited}")

    if errors:
        print("Explore Insights validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    counts = ", ".join(f"{name}={len(snps)}" for name, snps in EXPECTED.items())
    print(f"Explore Insights valid: registry=77 unique rsIDs; {counts}; pharmacogenomics=separate.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
