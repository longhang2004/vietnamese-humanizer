"""Tải và kiểm tra file cấu hình style guide / glossary cho CLI."""

from __future__ import annotations

import re
from dataclasses import dataclass
from pathlib import Path
from typing import Any

import yaml

CONFIG_FILENAMES = (".viet-writing.yml", ".viet-writing.yaml")
VALID_SKILLS = frozenset(
    {
        "humanizer-vi",
        "translationese-cleaner-vi",
        "grammar-checker-vi",
        "style-guide-vi",
    }
)
PATTERN_ID_RE = re.compile(r"^VI-(?:HUM|TRA|GRA|STY)-[A-Z][0-9]{2}$")
ALLOWED_TOP_LEVEL_KEYS = frozenset(
    {
        "schema_version",
        "skills",
        "disabled_patterns",
        "allowed_acronyms",
        "protected_terms",
        "glossary",
        "pronouns",
    }
)
ALLOWED_GLOSSARY_KEYS = frozenset({"preferred", "avoid", "note", "case_sensitive"})
ALLOWED_PRONOUN_KEYS = frozenset({"preferred", "avoid"})


@dataclass(frozen=True)
class GlossaryRule:
    """Một quy tắc thuật ngữ dự án cần chuẩn hóa khi lint."""

    preferred: str
    avoid: tuple[str, ...]
    note: str = ""
    case_sensitive: bool = False


@dataclass(frozen=True)
class PronounPolicy:
    """Quy ước đại từ xưng hô ưu tiên hoặc cần tránh trong dự án."""

    preferred: tuple[str, ...] = ()
    avoid: tuple[str, ...] = ()


@dataclass(frozen=True)
class LintConfig:
    """Cấu hình style guide và glossary đọc từ `.viet-writing.yml`."""

    skills: frozenset[str] | None = None
    disabled_patterns: frozenset[str] = frozenset()
    allowed_acronyms: frozenset[str] = frozenset()
    protected_terms: tuple[str, ...] = ()
    glossary: tuple[GlossaryRule, ...] = ()
    pronouns: PronounPolicy = PronounPolicy()
    source: Path | None = None


def _require_non_empty_str(value: Any, label: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"cấu hình không hợp lệ tại '{label}': phải là chuỗi không rỗng")
    return value.strip()


def _string_list(raw: dict[str, Any], key: str) -> tuple[str, ...]:
    if key not in raw:
        return ()
    value = raw[key]
    if not isinstance(value, list):
        raise ValueError(f"cấu hình không hợp lệ tại '{key}': phải là danh sách")
    seen: list[str] = []
    for index, item in enumerate(value):
        cleaned = _require_non_empty_str(item, f"{key}[{index}]")
        if cleaned not in seen:
            seen.append(cleaned)
    return tuple(seen)


def _parse_glossary(raw: dict[str, Any]) -> tuple[GlossaryRule, ...]:
    if "glossary" not in raw:
        return ()
    entries = raw["glossary"]
    if not isinstance(entries, list):
        raise ValueError("cấu hình không hợp lệ tại 'glossary': phải là danh sách")
    rules: list[GlossaryRule] = []
    for index, entry in enumerate(entries):
        if not isinstance(entry, dict):
            raise ValueError(
                f"cấu hình không hợp lệ tại 'glossary[{index}]': phải là mapping"
            )
        unknown = sorted(set(entry) - ALLOWED_GLOSSARY_KEYS)
        if unknown:
            raise ValueError(
                f"cấu hình không hợp lệ tại 'glossary[{index}]': "
                f"khóa không hỗ trợ {', '.join(unknown)}"
            )
        preferred = _require_non_empty_str(
            entry.get("preferred"), f"glossary[{index}].preferred"
        )
        avoid = _string_list(entry, "avoid")
        if not avoid:
            raise ValueError(
                f"cấu hình không hợp lệ tại 'glossary[{index}].avoid': "
                "phải có ít nhất một cụm cần tránh"
            )
        note_raw = entry.get("note", "")
        if not isinstance(note_raw, str):
            raise ValueError(
                f"cấu hình không hợp lệ tại 'glossary[{index}].note': phải là chuỗi"
            )
        case_sensitive = entry.get("case_sensitive", False)
        if not isinstance(case_sensitive, bool):
            raise ValueError(
                f"cấu hình không hợp lệ tại 'glossary[{index}].case_sensitive': "
                "phải là boolean"
            )
        rules.append(
            GlossaryRule(
                preferred=preferred,
                avoid=avoid,
                note=note_raw.strip(),
                case_sensitive=case_sensitive,
            )
        )
    return tuple(rules)


def _parse_pronouns(raw: dict[str, Any]) -> PronounPolicy:
    if "pronouns" not in raw:
        return PronounPolicy()
    section = raw["pronouns"]
    if not isinstance(section, dict):
        raise ValueError("cấu hình không hợp lệ tại 'pronouns': phải là mapping")
    unknown = sorted(set(section) - ALLOWED_PRONOUN_KEYS)
    if unknown:
        raise ValueError(
            f"cấu hình không hợp lệ tại 'pronouns': khóa không hỗ trợ {', '.join(unknown)}"
        )
    return PronounPolicy(
        preferred=_string_list(section, "preferred"),
        avoid=_string_list(section, "avoid"),
    )


def discover_config(target: Path) -> Path | None:
    """Tìm `.viet-writing.yml` hoặc `.viet-writing.yaml` từ target ngược lên tới root Git."""
    resolved = target.resolve()
    start = resolved if resolved.is_dir() else resolved.parent
    for directory in (start, *start.parents):
        for filename in CONFIG_FILENAMES:
            candidate = directory / filename
            if candidate.is_file():
                return candidate
        if (directory / ".git").exists():
            break
    return None


def load_config(path: Path) -> LintConfig:
    """Đọc và kiểm tra tính hợp lệ của file cấu hình CLI."""
    try:
        content = path.read_text(encoding="utf-8")
        raw = yaml.safe_load(content)
    except yaml.YAMLError as exc:
        raise ValueError(f"file cấu hình YAML không hợp lệ ({path}): {exc}") from exc
    if not isinstance(raw, dict):
        raise ValueError(f"file cấu hình phải là YAML mapping: {path}")

    unknown = sorted(set(raw) - ALLOWED_TOP_LEVEL_KEYS)
    if unknown:
        raise ValueError(
            f"cấu hình không hợp lệ ({path}): khóa không hỗ trợ {', '.join(unknown)}"
        )

    if "schema_version" in raw and raw["schema_version"] != "1.0":
        raise ValueError(
            f"cấu hình không hợp lệ ({path}): schema_version phải là '1.0'"
        )

    skills_values = _string_list(raw, "skills") if "skills" in raw else None
    if skills_values is not None:
        invalid_skills = sorted(set(skills_values) - VALID_SKILLS)
        if invalid_skills:
            raise ValueError(
                f"cấu hình không hợp lệ ({path}): skill không hợp lệ "
                f"{', '.join(invalid_skills)}"
            )
        skills: frozenset[str] | None = frozenset(skills_values)
    else:
        skills = None

    disabled = _string_list(raw, "disabled_patterns")
    invalid_patterns = [item for item in disabled if not PATTERN_ID_RE.match(item)]
    if invalid_patterns:
        raise ValueError(
            f"cấu hình không hợp lệ ({path}): pattern ID không hợp lệ "
            f"{', '.join(invalid_patterns)}"
        )

    return LintConfig(
        skills=skills,
        disabled_patterns=frozenset(disabled),
        allowed_acronyms=frozenset(_string_list(raw, "allowed_acronyms")),
        protected_terms=_string_list(raw, "protected_terms"),
        glossary=_parse_glossary(raw),
        pronouns=_parse_pronouns(raw),
        source=path,
    )
