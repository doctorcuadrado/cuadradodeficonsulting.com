"""Create a self-contained Precision Wellness file for Claude Design editing."""

from pathlib import Path
import re


ROOT = Path(__file__).resolve().parent
source = (ROOT / "index.html").read_text(encoding="utf-8")
css = (ROOT / "assets" / "ecosystem.css").read_text(encoding="utf-8")
js = (ROOT / "assets" / "ecosystem.js").read_text(encoding="utf-8")
data_js = (ROOT / "data" / "platform-data.js").read_text(encoding="utf-8")

source = re.sub(r'\s*<meta http-equiv="Content-Security-Policy"[^>]*>', "", source)
source = re.sub(r'\s*<link rel="canonical"[^>]*>', "", source)
source = re.sub(r'\s*<link rel="stylesheet" href="assets/ecosystem.css">', f"\n<style>\n{css}\n</style>", source)
source = re.sub(r'\s*<script src="data/platform-data.js" defer></script>', f"\n<script>\n{data_js}\n</script>", source)
source = re.sub(r'\s*<script src="assets/ecosystem.js" defer></script>', f"\n<script>\n{js}\n</script>", source)

(ROOT / "Precision Wellness - ACTUAL.dc.html").write_text(source, encoding="utf-8")
print("Created Precision Wellness - ACTUAL.dc.html")
