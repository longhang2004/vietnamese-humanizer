"""The public showcase must preserve the actual recorded generations."""

import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_web_showcase_matches_every_recorded_generation() -> None:
    result = subprocess.run(
        [sys.executable, str(ROOT / "scripts/export_web_comparisons.py"), "--check"],
        capture_output=True, text=True, check=False,
    )
    assert result.returncode == 0, result.stdout + result.stderr
    public = json.loads((ROOT / "web/frontend/content/comparisons.json").read_text())
    expected_batches = (
        "docs/research/2026-11-04-web-comparisons",
        "docs/research/2026-12-04-wave-ab-comparisons",
        "docs/research/2026-12-06-wave-c-comparisons",
    )
    for condition, field in (("baseline", "without"), ("with-skills", "with")):
        expected_pairs: list[tuple[str, str]] = []
        for batch_dir in expected_batches:
            recorded = json.loads((ROOT / batch_dir / f"{condition}.json").read_text())
            expected_pairs.extend((case["id"], case["output"]) for case in recorded["cases"])
        assert [(case["id"], case[field]) for case in public["cases"]] == expected_pairs
    assert len(public["cases"]) == 12
