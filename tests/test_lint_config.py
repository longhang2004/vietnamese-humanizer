"""Unit tests and CLI integration tests for `.viet-writing.yml` config support."""

from __future__ import annotations

from pathlib import Path

import pytest

from vietnamese_writing_skills.cli.lint import lint_text, main
from vietnamese_writing_skills.core.config import (
    GlossaryRule,
    LintConfig,
    PronounPolicy,
    discover_config,
    load_config,
)


def _ids(text: str, config: LintConfig | None = None, skills: set[str] | None = None) -> list[str]:
    return [issue["pattern_id"] for issue in lint_text(text, skills=skills, config=config)]


def test_load_config_parses_full_style_guide_and_glossary(tmp_path: Path) -> None:
    cfg_path = tmp_path / ".viet-writing.yml"
    cfg_path.write_text(
        """schema_version: "1.0"
skills:
  - humanizer-vi
  - style-guide-vi
disabled_patterns:
  - VI-HUM-L02
allowed_acronyms:
  - SDK
  - OIDC
protected_terms:
  - Tài Khoản Pro
glossary:
  - preferred: người dùng
    avoid:
      - user
      - users
    note: Thống nhất tiếng Việt trong tài liệu hướng dẫn.
pronouns:
  preferred:
    - bạn
    - chúng tôi
  avoid:
    - quý khách
    - mình
""",
        encoding="utf-8",
    )

    cfg = load_config(cfg_path)
    assert cfg.skills == frozenset({"humanizer-vi", "style-guide-vi"})
    assert cfg.disabled_patterns == frozenset({"VI-HUM-L02"})
    assert cfg.allowed_acronyms == frozenset({"SDK", "OIDC"})
    assert cfg.protected_terms == ("Tài Khoản Pro",)
    assert cfg.glossary == (
        GlossaryRule(
            preferred="người dùng",
            avoid=("user", "users"),
            note="Thống nhất tiếng Việt trong tài liệu hướng dẫn.",
            case_sensitive=False,
        ),
    )
    assert cfg.pronouns == PronounPolicy(
        preferred=("bạn", "chúng tôi"),
        avoid=("quý khách", "mình"),
    )
    assert cfg.source == cfg_path


@pytest.mark.parametrize(
    ("body", "expected_fragment"),
    [
        ("- mot\n- hai\n", "YAML mapping"),
        ("unknown_key: true\n", "khóa không hỗ trợ"),
        ("schema_version: '2.0'\n", "schema_version"),
        ("skills:\n  - unknown-skill\n", "skill không hợp lệ"),
        ("disabled_patterns:\n  - BAD-01\n", "pattern ID không hợp lệ"),
        ("glossary:\n  - preferred: ''\n    avoid: [foo]\n", "preferred"),
        ("glossary:\n  - preferred: dịch vụ\n    avoid: []\n", "avoid"),
        ("pronouns:\n  preferred: bạn\n", "phải là danh sách"),
    ],
)
def test_load_config_rejects_invalid_configs(
    tmp_path: Path, body: str, expected_fragment: str
) -> None:
    cfg_path = tmp_path / ".viet-writing.yml"
    cfg_path.write_text(body, encoding="utf-8")
    with pytest.raises(ValueError, match=expected_fragment):
        load_config(cfg_path)


def test_disabled_patterns_suppresses_catalog_and_special_rules() -> None:
    text = (
        "Trong bối cảnh không ngừng phát triển, XYZ cần ổn định. "
        "Hệ thống ghi log mỗi phút để đội kỹ thuật kiểm tra nhanh."
    )
    assert "VI-HUM-L02" in _ids(text)
    assert "VI-STY-T02" in _ids(text)

    cfg = LintConfig(disabled_patterns=frozenset({"VI-HUM-L02", "VI-STY-T02"}))
    found = _ids(text, config=cfg)
    assert "VI-HUM-L02" not in found
    assert "VI-STY-T02" not in found


def test_allowed_acronyms_exempts_listed_acronyms_only() -> None:
    text = "Cài ACME trước rồi cấu hình XYZ sau."
    assert [
        issue["occurrences"][0]["matched_text"]
        for issue in lint_text(text, skills={"style-guide-vi"})
        if issue["pattern_id"] == "VI-STY-T02"
    ] == ["ACME", "XYZ"]

    cfg = LintConfig(allowed_acronyms=frozenset({"ACME"}))
    remaining = [
        issue["occurrences"][0]["matched_text"]
        for issue in lint_text(text, skills={"style-guide-vi"}, config=cfg)
        if issue["pattern_id"] == "VI-STY-T02"
    ]
    assert remaining == ["XYZ"]


def test_protected_terms_mask_brand_names_and_keep_offsets() -> None:
    text = "Dùng Sản Phẩm Pro rồi Giải Pháp sai."
    without_cfg = [
        issue["occurrences"][0]["matched_text"]
        for issue in lint_text(text, skills={"style-guide-vi"})
        if issue["pattern_id"] == "VI-STY-C01"
    ]
    assert "Sản Phẩm" in without_cfg
    assert "Giải Pháp" in without_cfg

    cfg = LintConfig(protected_terms=("Sản Phẩm Pro",))
    issues = lint_text(text, skills={"style-guide-vi"}, config=cfg)
    styl_matches = [
        issue["occurrences"][0]["matched_text"]
        for issue in issues
        if issue["pattern_id"] == "VI-STY-C01"
    ]
    assert styl_matches == ["Giải Pháp"]
    assert issues[0]["column"] == text.index("Giải Pháp") + 1


def test_glossary_and_pronoun_policies_respect_boundaries_and_protected_content() -> None:
    cfg = LintConfig(
        glossary=(
            GlossaryRule(
                preferred="người dùng",
                avoid=("user", "End-User"),
                note="Dùng nhất quán tiếng Việt.",
            ),
            GlossaryRule(
                preferred="API",
                avoid=("api",),
                case_sensitive=True,
            ),
        ),
        pronouns=PronounPolicy(
            preferred=("bạn", "chúng tôi"),
            avoid=("quý khách", "mình"),
        ),
    )

    text = """```text
user và quý khách trong code fence
```
Xem `user` tại https://example.com/user và biến username.
Xin mời quý khách xem mục user; còn API ổn định và api cần viết hoa, tụi tự mình kiểm tra.
"""
    issues = lint_text(text, config=cfg)
    by_id = {issue["pattern_id"]: issue for issue in issues}
    assert "VI-CFG-G01" in by_id
    glossary_matches = [
        issue["occurrences"][0]["matched_text"]
        for issue in issues
        if issue["pattern_id"] == "VI-CFG-G01"
    ]
    assert glossary_matches == ["user", "api"]
    assert "VI-CFG-P01" in by_id
    assert by_id["VI-CFG-P01"]["occurrences"][0]["matched_text"] == "quý khách"
    assert "bạn, chúng tôi" in by_id["VI-CFG-P01"]["message"]
    assert "VI-CFG-G01" not in _ids(text, config=cfg, skills={"humanizer-vi"})


def test_discover_config_stops_at_git_boundary(tmp_path: Path) -> None:
    (tmp_path / ".viet-writing.yml").write_text("schema_version: '1.0'\n", encoding="utf-8")
    repo = tmp_path / "repo"
    (repo / ".git").mkdir(parents=True)
    nested = repo / "docs"
    nested.mkdir()
    doc = nested / "guide.md"
    doc.write_text("Nội dung sạch.", encoding="utf-8")

    assert discover_config(doc) is None

    project_cfg = repo / ".viet-writing.yaml"
    project_cfg.write_text("schema_version: '1.0'\n", encoding="utf-8")
    assert discover_config(doc) == project_cfg


def test_cli_autoload_explicit_config_and_no_config(
    tmp_path: Path, capsys: pytest.CaptureFixture[str]
) -> None:
    (tmp_path / ".git").mkdir()
    (tmp_path / ".viet-writing.yml").write_text(
        """schema_version: "1.0"
glossary:
  - preferred: người dùng
    avoid:
      - user
""",
        encoding="utf-8",
    )
    docs_dir = tmp_path / "docs"
    docs_dir.mkdir()
    article = docs_dir / "intro.md"
    article.write_text("Hướng dẫn cho user mới.", encoding="utf-8")

    assert main([str(article), "--format", "json"]) == 1
    out = capsys.readouterr().out
    assert "VI-CFG-G01" in out

    assert main([str(article), "--no-config"]) == 0
    capsys.readouterr()

    custom = tmp_path / "custom.yml"
    custom.write_text(
        "glossary:\n  - preferred: tài khoản\n    avoid:\n      - account\n",
        encoding="utf-8",
    )
    assert main([str(article), "--config", str(custom)]) == 0
    capsys.readouterr()

    bad = tmp_path / "bad.yml"
    bad.write_text("unknown_option: 1\n", encoding="utf-8")
    assert main([str(article), "--config", str(bad)]) == 2
    assert "khóa không hỗ trợ" in capsys.readouterr().err
