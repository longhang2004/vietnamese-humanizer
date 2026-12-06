from __future__ import annotations

import re
import tomllib
from pathlib import Path

import yaml

from vietnamese_writing_skills.cli.lint import main

ROOT = Path(__file__).resolve().parents[1]


def test_lint_cli_supports_multiple_paths_dedup_and_per_file_configs(
    tmp_path: Path, capsys
) -> None:
    sub_a = tmp_path / "a"
    sub_b = tmp_path / "b"
    sub_a.mkdir()
    sub_b.mkdir()
    (sub_a / ".viet-writing.yml").write_text(
        "disabled_patterns:\n  - VI-STY-T02\n",
        encoding="utf-8",
    )
    (sub_b / ".viet-writing.yml").write_text(
        "allowed_acronyms: []\n",
        encoding="utf-8",
    )
    file_a = sub_a / "doc.md"
    file_b = sub_b / "doc.md"
    file_a.write_text("Nhóm rà lại SLA trong tài liệu.\n", encoding="utf-8")
    file_b.write_text("Nhóm rà lại SLA trong tài liệu.\n", encoding="utf-8")

    code = main([str(file_a), str(file_b), str(file_a), "--format", "json"])
    assert code == 1
    out = capsys.readouterr().out
    assert out.count("VI-STY-T02") == 1
    assert str(file_b) in out


def test_lint_cli_github_format_and_fail_on_thresholds(tmp_path: Path, capsys) -> None:
    warning_only = tmp_path / "warn.md"
    warning_only.write_text("Nhóm rà lại SLA trước khi ký.\n", encoding="utf-8")

    assert main([str(warning_only), "--format", "github", "--fail-on", "error"]) == 0
    ann = capsys.readouterr().out
    assert "::warning file=" in ann
    assert "title=VI-STY-T02 (warning)::" in ann

    assert main([str(warning_only), "--fail-on", "warning"]) == 1
    capsys.readouterr()

    assert main([str(warning_only), "--fail-on", "never"]) == 0
    capsys.readouterr()

    with_error = tmp_path / "err.md"
    with_error.write_text("Hôm nay trời đẹp .\n", encoding="utf-8")
    assert main([str(with_error), "--format", "github", "--fail-on", "error"]) == 1
    err_ann = capsys.readouterr().out
    assert "::error file=" in err_ann
    assert "title=VI-GRA-P01 (error)::" in err_ann

    escaped_path = tmp_path / "note,1.md"
    escaped_path.write_text("Tỷ lệ A là 15%, tỷ lệ B là 20 %.\n", encoding="utf-8")
    assert main([str(escaped_path), "--format", "github", "--fail-on", "never"]) == 0
    notice_ann = capsys.readouterr().out
    assert "::notice file=" in notice_ann
    assert "note%2C1.md" in notice_ann
    assert "title=VI-STY-N02 (preference)::" in notice_ann


def test_pre_commit_hooks_manifest_matches_cli_entrypoint() -> None:
    hooks = yaml.safe_load((ROOT / ".pre-commit-hooks.yaml").read_text(encoding="utf-8"))
    assert isinstance(hooks, list) and len(hooks) == 1
    hook = hooks[0]
    scripts = tomllib.loads((ROOT / "pyproject.toml").read_text(encoding="utf-8"))["project"][
        "scripts"
    ]
    assert hook["id"] == "viet-writing-lint"
    assert hook["entry"] in scripts
    assert hook["language"] == "python"
    assert set(hook["types_or"]) >= {"markdown", "text"}


def test_composite_github_action_uses_env_instead_of_direct_input_interpolation() -> None:
    action = yaml.safe_load((ROOT / "action.yml").read_text(encoding="utf-8"))
    assert action["runs"]["using"] == "composite"
    expected_inputs = {
        "paths",
        "recursive",
        "format",
        "fail-on",
        "config",
        "no-config",
        "skills",
        "python-version",
    }
    assert expected_inputs.issubset(action["inputs"])
    for step in action["runs"]["steps"]:
        run_body = step.get("run", "")
        assert not re.search(r"\$\{\{\s*inputs\.", run_body)
