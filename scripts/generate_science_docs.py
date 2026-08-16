#!/usr/bin/env python3
"""Generate scientific control documents from the central browser data registry."""

from __future__ import annotations

import json
from pathlib import Path
import shutil
import subprocess


ROOT = Path(__file__).resolve().parents[1]
DATA_FILE = ROOT / "precision-wellness" / "data" / "platform-data.js"


def load_platform_data() -> dict:
    jsc = shutil.which("jsc") or "/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc"
    if not Path(jsc).exists():
        raise SystemExit("JavaScriptCore (jsc) is required to regenerate the scientific documents.")
    script = "print(JSON.stringify(window.PWI_DATA));"
    result = subprocess.run(
        [jsc, "-e", "var window={};", str(DATA_FILE), "-e", script],
        check=True,
        capture_output=True,
        text=True,
    )
    return json.loads(result.stdout)


def clean(value) -> str:
    return str(value).replace("|", "\\|").replace("\n", " ").strip()


def write_markers(data: dict) -> None:
    markers = data["geneticMarkersData"]
    lines = [
        "# Genetic Markers",
        "",
        f"Source-of-truth registry for the current panel: **{len(markers)} unique genetic markers / SNPs**.",
        "",
        "This file describes what may be evaluated. It contains no genotype, sample ID, risk category, personal result or personal recommendation.",
        "",
        "| # | Report gene | Canonical | Display | SNP | Source category | Exact authorized trait | Internal evidence context | Additional insight | Interpretation limitation |",
        "|---:|---|---|---|---|---|---|---|:---:|---|",
    ]
    for index, marker in enumerate(markers, 1):
        lines.append(
            f"| {index} | {clean(marker['gene']) or 'Intergenic'} | {clean(marker['canonicalGene']) or 'Intergenic'} | "
            f"{clean(marker['displayGene'])} | {marker['snp']} | {clean(marker['category'])} | "
            f"{clean(' / '.join(marker['traits']))} | {clean(marker['evidenceType'])} | "
            f"{'Yes' if marker['isAdditionalInsight'] else 'No'} | {clean(marker['limitations'])} |"
        )
    lines += [
        "",
        "## Nomenclature controls",
        "",
        "- `PPARγ2` is displayed from the report; canonical gene: `PPARG`.",
        "- `PGC1α` is displayed from the report; canonical gene: `PPARGC1A`.",
        "- `GLUT2` is displayed from the report; canonical gene: `SLC2A2`.",
        "- `NRF2` is displayed from the report; canonical gene: `NFE2L2`.",
        "- The six HLA SNPs are components of one multi-marker susceptibility algorithm, not six simple independent gene conclusions.",
        "- `rs12272004` remains intergenic. No gene is assigned to it.",
    ]
    (ROOT / "GENETIC_MARKERS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def write_mapping(data: dict) -> None:
    markers = {marker["id"]: marker for marker in data["geneticMarkersData"]}
    lines = [
        "# Program Genetic Mapping",
        "",
        "Generated from `precision-wellness/data/platform-data.js`. The source category serves as the scientific domain in this control matrix.",
        "",
        "| Program | Domain | Gene display | Canonical gene | SNP | Trait | Evidence classification | Interpretation limitation |",
        "|---|---|---|---|---|---|---|---|",
    ]
    for program in data["programsData"]:
        if not program["markerIds"]:
            lines.append(f"| {clean(program['name'])} | Medication-specific PGx pathway | — | — | — | Validated medication-specific PGx assay | Dedicated PGx evidence | {clean(program['limitations'])} |")
            continue
        for marker_id in program["markerIds"]:
            marker = markers[marker_id]
            lines.append(
                f"| {clean(program['name'])} | {clean(marker['sourceSection'])} | {clean(marker['displayGene'])} | "
                f"{clean(marker['canonicalGene']) or 'Intergenic'} | {marker['snp']} | {clean(' / '.join(marker['traits']))} | "
                f"{clean(marker['evidenceType'])} | {clean(marker['limitations'])} |"
            )
    lines += [
        "",
        "## Advanced interpretation module",
        "",
        "Hormone & Methylation Insights™ is an advanced module for Precision Woman™ and Precision Longevity™ where appropriate. It integrates pathway findings with life stage, relevant biomarkers and PharmD clinical interpretation.",
    ]
    (ROOT / "PROGRAM_GENETIC_MAPPING.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def write_rules() -> None:
    text = """# Scientific Copy Rules

## Product framing

- The product is professional interpretation, consultation, pharmaceutical insight and personalized strategy.
- Genetic testing is infrastructure. Do not sell the experience as a DNA test, a PDF or “77 genes.”
- Use “77 genetic markers / SNPs” only when panel size is scientifically relevant.
- One baseline may support multiple programs when appropriate; do not imply eight separate tests.

## Clinical interpretation standards

- Nutrigenetic findings are integrated with nutrition, medications, supplements, lifestyle and relevant biomarkers.
- Medication-specific pharmacogenomic interpretation uses a validated PGx panel, the current medication profile and PharmD clinical judgment.
- Genetic findings establish areas of clinical relevance and prioritization within the complete patient context.
- Medication and supplement review supports a coordinated, personalized wellness strategy.
- Each marker gains meaning through evidence review, professional interpretation and individualized context.

## Preferred language

- “may influence”
- “genetic predisposition”
- “genetically influenced response”
- “nutrient-related genetic insight”
- “potentially increased nutritional consideration”
- “area worth evaluating”
- “interpreted alongside symptoms, medications, lifestyle and appropriate clinical evaluation”

## Quality-control standards

- Describe genetic findings as one clinically useful layer within a complete professional assessment.
- Connect weight, performance and wellness insights to modifiable factors and the personalized plan.
- Integrate current laboratory values when evaluating hormone, glucose, insulin, lipid, vitamin or mineral status.
- Use the dedicated validated PGx pathway for medication-response interpretation.
- Assign medication-response relevance only where the validated PGx evidence supports it.

## Women's wellness

- Hormone-related markers add pathway intelligence to a broader clinical picture.
- Interpret reproductive and hormonal concerns through appropriate history, symptoms, biomarkers and professional evaluation.
- Coordinate contraceptive, HRT, pregnancy and nursing considerations through the appropriate clinical pathway.
- Frame fertility-related conversations around individualized assessment and professional coordination.

## Longevity

- Lead with healthy aging, healthspan, long-term wellness, metabolic resilience, preservation of function, muscle and bone support, and cardiometabolic wellness.
- Present longevity as a coordinated strategy built from multiple systems, modifiable factors and longitudinal follow-through.

## Sleep & recovery

- Integrate sleep and recovery findings with symptoms, routines, training load, medications and the appropriate clinical assessment.
- Use injury-related associations to guide recovery priorities, technique, load management and professional follow-through.

## Digestive

- Interpret HLA susceptibility through the complete digestive history and appropriate clinical evaluation.
- Make dietary decisions through the combined lens of findings, symptoms, tolerance and professional guidance.
- Route microbiome and gastrointestinal disease concerns through the appropriate dedicated evaluation.

## Evidence hierarchy (internal only)

- Level A — Nutrigenetic interaction with actionable report recommendation.
- Level B — Fitness/exercise response marker with report recommendation.
- Level C — Additional health/wellness association.
- Level D — Hormone/methylation additional insight without direct personalized recommendation.
- Keep evidence grades within the professional interpretation system unless a validated public framework is intentionally designed.

## Public data safety

- Never display a person's genotype, name from a report, sample ID, risk category, personal recommendation or result on public pages.
- Public pages describe what can be evaluated, not what a particular person’s result was.
"""
    (ROOT / "SCIENTIFIC_COPY_RULES.md").write_text(text, encoding="utf-8")


def write_changelog(data: dict) -> None:
    lines = [
        "# Changelog — Precision Wellness Intelligence",
        "",
        "## 2026-08-12 — Complete platform rearchitecture",
        "",
        "- Preserved the existing static architecture, Precision Performance™ page, assets, animations and evaluation flow.",
        "- Repositioned Precision Performance™ as Program 01 and flagship of Precision Wellness Intelligence.",
        f"- Added a central registry containing exactly {len(data['geneticMarkersData'])} authorized markers / SNPs.",
        "- Normalized report and canonical nomenclature for PPARG, PPARGC1A, SLC2A2 and NFE2L2.",
        "- Modeled HLA as a six-marker susceptibility algorithm and retained rs12272004 as intergenic.",
        "- Created data-driven program configuration and one reusable program-page renderer.",
        "- Added Precision Woman™, Longevity™, Metabolic™, Nutrients™, Sleep & Recovery™, Cardiometabolic™ and Digestive™.",
        "- Established Precision Pharmacogenomics™ as a medication-specific pathway using a validated independent PGx panel.",
        "- Added a dedicated Pharmaceutical Services page and reusable consultation component.",
        "- Added an educational Gene Explorer with program, category and search filters.",
        "- Added One Genetic Baseline, a six-step customer journey and a PharmD-led clinical interpretation architecture.",
        "- Removed the unauthorized COL1A1 public example from Precision Performance™ and replaced it with authorized injury-context markers.",
        "- Added SEO metadata for nutrigenomics, wellness, performance, nutrition and pharmaceutical consultation in Puerto Rico.",
        "- Added generated scientific control documents and expanded automated site validation.",
    ]
    (ROOT / "CHANGELOG_PRECISION_WELLNESS.md").write_text("\n".join(lines) + "\n", encoding="utf-8")


def main() -> None:
    data = load_platform_data()
    if len(data["geneticMarkersData"]) != 77:
        raise SystemExit("Registry must contain exactly 77 unique markers.")
    write_markers(data)
    write_mapping(data)
    write_rules()
    write_changelog(data)
    print("Generated four Precision Wellness scientific control documents.")


if __name__ == "__main__":
    main()
