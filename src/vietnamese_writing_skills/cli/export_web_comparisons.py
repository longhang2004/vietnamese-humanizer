"""Publish recorded AI outputs verbatim across comparison batches."""

import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
OUTPUT = ROOT / "web/frontend/content/comparisons.json"
BATCH_SPECS = (
    {
        "id": "2026-11-04-web-comparisons",
        "directory": "docs/research/2026-11-04-web-comparisons",
        "generator": "Codex subagents",
        "modelVersion": "Exact provider version is not exposed by the subagent tool",
        "method": (
            "Two separate agent contexts, identical requests and drafts; "
            "all six pairs published verbatim. Shared host instructions apply to both "
            "conditions. No fixed sampling seed or independent human evaluation."
        ),
    },
    {
        "id": "2026-12-04-wave-ab-comparisons",
        "directory": "docs/research/2026-12-04-wave-ab-comparisons",
        "generator": "Antigravity research subagents",
        "modelVersion": "Exact provider version is not exposed by the subagent tool",
        "method": (
            "Two separate research subagent contexts, identical requests and drafts; "
            "all four Wave A/B pairs published verbatim. Shared host instructions apply to both "
            "conditions. No fixed sampling seed or independent human evaluation."
        ),
    },
    {
        "id": "2026-12-06-wave-c-comparisons",
        "directory": "docs/research/2026-12-06-wave-c-comparisons",
        "generator": "Antigravity research subagents",
        "modelVersion": "Exact provider version is not exposed by the subagent tool",
        "method": (
            "Two separate research subagent contexts, identical requests and drafts; "
            "both Wave C social AI-slop pairs published verbatim. Shared host instructions "
            "apply to both conditions. No fixed sampling seed or independent human evaluation."
        ),
    },
)


def _load_batch(spec: dict[str, str]) -> tuple[dict, list[dict], dict[str, str]]:
    runs = ROOT / spec["directory"]
    briefs = json.loads((runs / "briefs.json").read_text(encoding="utf-8"))
    baseline = json.loads((runs / "baseline.json").read_text(encoding="utf-8"))
    guided = json.loads((runs / "with-skills.json").read_text(encoding="utf-8"))
    ids = [case["id"] for case in briefs["cases"]]
    outputs = []
    for run in (baseline, guided):
        rows = run["cases"]
        if [row["id"] for row in rows] != ids or len(set(ids)) != len(ids):
            raise ValueError("All recorded cases must appear exactly once, in brief order")
        if not all(isinstance(row["output"], str) and row["output"].strip() for row in rows):
            raise ValueError("Every case needs its recorded output")
        outputs.append({row["id"]: row["output"] for row in rows})
    references = guided["references_read"]
    for name in references:
        path = (ROOT / name).resolve()
        if not path.is_relative_to(ROOT / "skills/humanizer-vi"):
            raise ValueError("Only humanizer references belong in source metadata")
    archive = json.loads((runs / "reference-hashes.json").read_text(encoding="utf-8"))
    reference_hashes = archive["sha256"]
    if (
        archive["skill_commit"] != guided["skill_commit"]
        or set(reference_hashes) != set(references)
    ):
        raise ValueError("Archived hashes must cover the references from the recorded skill commit")
    if any(not re.fullmatch(r"[0-9a-f]{64}", digest) for digest in reference_hashes.values()):
        raise ValueError("Archived reference hashes must be SHA-256 digests")
    sources = [runs / name for name in ("briefs.json", "baseline.json", "with-skills.json")]
    source_hashes = {
        **{
            path.relative_to(ROOT).as_posix(): hashlib.sha256(path.read_bytes()).hexdigest()
            for path in sources
        },
        **{name: reference_hashes[name] for name in references},
    }
    batch_meta = {
        "id": spec["id"],
        "recordedOn": briefs["created_on"],
        "generator": spec["generator"],
        "modelVersion": spec["modelVersion"],
        "skillCommit": guided["skill_commit"],
        "method": spec["method"],
        "sourceDirectory": spec["directory"],
        "caseCount": len(ids),
        "sourceHashes": source_hashes,
    }
    cases = [
        {
            **case,
            "without": outputs[0][case["id"]],
            "with": outputs[1][case["id"]],
            "batchId": spec["id"],
            "recordedOn": briefs["created_on"],
            "sourceDirectory": spec["directory"],
        }
        for case in briefs["cases"]
    ]
    return batch_meta, cases, source_hashes


def render() -> str:
    batches: list[dict] = []
    all_cases: list[dict] = []
    merged_hashes: dict[str, str] = {}
    seen_case_ids: set[str] = set()
    for spec in BATCH_SPECS:
        batch_meta, cases, source_hashes = _load_batch(spec)
        for case in cases:
            if case["id"] in seen_case_ids:
                raise ValueError(f"Duplicate comparison case ID across batches: {case['id']}")
            seen_case_ids.add(case["id"])
        batches.append(batch_meta)
        all_cases.extend(cases)
        merged_hashes.update(source_hashes)
    latest = batches[-1]
    data = {
        "generatedOn": latest["recordedOn"],
        "generator": " + ".join(batch["generator"] for batch in batches),
        "modelVersion": latest["modelVersion"],
        "skillCommit": latest["skillCommit"],
        "method": (
            "Recorded across three separate isolated agent-subagent batches "
            "(2026-11-04 Codex baseline/skill runs, 2026-12-04 Antigravity Wave A/B runs, "
            "and 2026-12-06 Antigravity Wave C runs); "
            "all pairs published verbatim without fixed sampling seeds or "
            "independent human scoring."
        ),
        "sourceDirectory": latest["sourceDirectory"],
        "batches": batches,
        "sourceHashes": merged_hashes,
        "cases": all_cases,
    }
    return json.dumps(data, ensure_ascii=False, indent=2) + "\n"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    expected = render()
    if args.check:
        if not OUTPUT.exists() or OUTPUT.read_text(encoding="utf-8") != expected:
            print("Recorded web examples are out of sync")
            return 1
    else:
        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(expected, encoding="utf-8")
    parsed = json.loads(expected)
    print(
        f"Web examples: all {len(parsed['cases'])} recorded pairs "
        f"across {len(parsed['batches'])} batches are unchanged"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
