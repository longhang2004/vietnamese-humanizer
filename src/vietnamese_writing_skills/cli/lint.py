from __future__ import annotations

import argparse
import json
import math
import re
import sys
from collections import Counter
from collections.abc import Iterable
from pathlib import Path
from typing import Any

from vietnamese_writing_skills.core.config import (
    GlossaryRule,
    LintConfig,
    PronounPolicy,
    discover_config,
    load_config,
)
from vietnamese_writing_skills.core.paths import data_location, repository_root
from vietnamese_writing_skills.core.patterns import iter_patterns, pattern_index

FENCE_RE = re.compile(r"^(\s*)([`~]{3,})(.*)$")
INLINE_CODE_RE = re.compile(r"`[^`\n]+`")
URL_START_RE = re.compile(r"(?:https?://|www\.)", flags=re.IGNORECASE)
EMAIL_RE = re.compile(r"\b[\w.+-]+@[\w.-]+\.\w+\b")
FILENAME_RE = re.compile(
    r"\b[\w.-]+\.(?:md|txt|yml|yaml|json|py|ts|tsx|js|jsx|mjs|cjs|html|css|"
    r"pdf|docx|xlsx|csv|png|jpg|jpeg|gif|svg|webp|zip|toml|ini|cfg|sh|bat|"
    r"exe|dll|so|rs|go|java|kt|rb|php|xml|env|lock)\b",
    flags=re.IGNORECASE,
)
BARE_DOMAIN_RE = re.compile(
    r"(?<![\wÀ-ỹĐđ/@])"
    r"[a-z0-9](?:[a-z0-9-]*[a-z0-9])?"
    r"(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*"
    r"\.(?:com|vn|org|net|io|dev|app|edu|gov|ai|co)(?:\.[a-z]{2})?"
    r"(?:/[^\s<>\"'«»“”()]*[^\s.,;:!?<>\"'«»“”()])?"
    r"(?![\wÀ-ỹĐđ])"
)
DOTFILE_EXT_RE = re.compile(
    r"(?<![\wÀ-ỹĐđ])\.(?:md|txt|yml|yaml|json|py|ts|tsx|js|jsx|mjs|cjs|html|css|"
    r"pdf|docx|xlsx|csv|png|jpg|jpeg|gif|svg|webp|zip|toml|ini|cfg|sh|bat|"
    r"xml|env|lock|git|github|claude-plugin|viet-writing(?:\.ya?ml)?)"
    r"(?:/[\w./-]+)?\b",
    flags=re.IGNORECASE,
)
MARKDOWN_LINK_TARGET_RE = re.compile(r"\]\(([^)\s]+)\)")
_MARKDOWN_LINK_SIMPLE_RE = re.compile(r"^[A-Za-z0-9_.-]+$")
ABBREV_RE = re.compile(r"\b(?:TP|P|Q|TT|GS|PGS|TS|ThS|BS|CN)\.[A-Za-zÀ-ỹĐđ.]+")
IDENTIFIER_RE = re.compile(r"\b(?:[A-Za-z_][A-Za-z0-9_]*_[A-Za-z0-9_]+|[A-Za-z]+::[A-Za-z:]+)\b")
SENTENCE_RE = re.compile(r"[^.!?\n]+[.!?]?", flags=re.UNICODE)
WORD_RE = re.compile(r"[\wÀ-ỹĐđ]+", flags=re.UNICODE)
LIST_PREFIX_RE = re.compile(r"^\s*(?:[-*+]|\d+[.)])\s+")
# Ký tự nguyên âm tiếng Việt có dấu (uppercase) — viết tắt thật không chứa các ký tự này
_VIETNAMESE_VOWEL_MARKS_RE = re.compile(
    r"[ÀÁẢÃẠĂẮẰẲẴẶÂẤẦẨẪẬÈÉẺẼẸÊẾỀỂỄỆÌÍỈĨỊÒÓỎÕỌÔỐỒỔỖỘƠỚỜỞỠỢÙÚỦŨỤƯỨỪỬỮỰỲÝỶỸỴ]"
)
SMART_QUOTE_OPEN = "\u201c"
SMART_QUOTE_CLOSE = "\u201d"
URL_STOP_CHARS = frozenset("<>\"'«»") | {SMART_QUOTE_OPEN, SMART_QUOTE_CLOSE}
PRONOUN_GROUPS = (
    ("bạn", "quý khách"),
    ("tôi", "chúng tôi"),
    ("chúng tôi", "chúng ta"),
    ("tôi", "mình"),
)
REFLEXIVE_MINH_PREV_WORDS = frozenset(
    {
        "một",
        "tự",
        "riêng",
        "chính",
        "thân",
        "của",
        "cho",
        "với",
        "chúng",
        "tụi",
        "bọn",
        "bên",
        "phía",
        "nhà",
        "lòng",
        "tay",
        "mắt",
        "đầu",
        "tim",
        "người",
        "đời",
        "quê",
        "quanh",
        "thấy",
        "nhớ",
        "biết",
        "nghĩ",
        "tưởng",
        "hiểu",
        "coi",
        "xem",
        "bảo",
        "nhủ",
        "hỏi",
        "nhắc",
        "khuyên",
        "trách",
        "đặt",
        "nhìn",
        "tin",
        "ép",
        "buộc",
        "giữ",
        "nhận",
        "về",
        "trong",
        "như",
        "giống",
        "hơn",
    }
)
RESULT_AUXILIARIES = {
    "sẽ",
    "đã",
    "đang",
    "bị",
    "được",
    "phải",
    "là",
    "chưa",
    "vẫn",
    "cũng",
    "không",
    "mới",
    "vừa",
    "đều",
    "cần",
}
RESULT_SUBJECTS = (
    ("chúng", "tôi"),
    ("chúng", "ta"),
    ("chúng", "mình"),
    ("công", "ty"),
    ("dữ", "liệu"),
    ("cuộc", "họp"),
    ("hệ", "thống"),
    ("người", "dùng"),
    ("khách", "hàng"),
    ("đơn", "vị"),
    ("bộ", "phận"),
    ("máy", "chủ"),
    ("dịch", "vụ"),
    ("kết", "quả"),
    ("phương", "án"),
    ("dự", "án"),
    ("quy", "trình"),
    ("tài", "liệu"),
    ("hồ", "sơ"),
    ("thời", "gian"),
    ("tốc", "độ"),
    ("tỷ", "lệ"),
    ("công", "việc"),
    ("sự", "cố"),
    ("nhân", "viên"),
    ("sản", "phẩm"),
    ("thiết", "bị"),
    ("kế", "hoạch"),
    ("phần", "mềm"),
    ("tiến", "độ"),
    ("chất", "lượng"),
    ("tôi",),
    ("bạn",),
    ("họ",),
    ("nó",),
    ("mình",),
    ("em",),
    ("anh",),
    ("chị",),
    ("ông",),
    ("bà",),
    ("ta",),
    ("nhóm",),
    ("việc",),
)
REPEATED_FUNCTION_WORDS = {
    "sẽ",
    "đã",
    "đang",
    "là",
    "được",
    "bị",
    "của",
    "và",
    "hoặc",
    "nhưng",
    "thì",
    "mà",
    "cho",
    "với",
    "trong",
    "không",
    "có",
    "các",
    "những",
    "một",
    "khi",
    "nếu",
    "để",
    "rằng",
    "vì",
    "rất",
    "cũng",
    "vẫn",
    "phải",
    "cần",
    "nên",
    "hay",
    "này",
    "đó",
    "từ",
    "đến",
    "tại",
    "do",
    "bởi",
}
SEVERITY_ORDER = {"high": 0, "medium": 1, "low": 2}
FINDING_TYPES = ("error", "warning", "preference", "heuristic")
SPECIAL_PATTERN_IDS = {
    "VI-GRA-C06",
    "VI-GRA-L01",
    "VI-GRA-P04",
    "VI-HUM-S01",
    "VI-HUM-S04",
    "VI-HUM-S07",
    "VI-STY-N02",
    "VI-STY-P01",
    "VI-STY-T01",
    "VI-STY-T02",
    "VI-TRA-S05",
}


def _blank_keep_newlines(line: str) -> str:
    return "".join("\n" if char == "\n" else " " for char in line)


def _compile_protected_terms(protected_terms: Iterable[str]) -> re.Pattern[str] | None:
    terms = tuple(
        sorted(
            {term.strip() for term in protected_terms if term.strip()},
            key=len,
            reverse=True,
        )
    )
    if not terms:
        return None
    alternatives = "|".join(re.escape(term) for term in terms)
    return re.compile(rf"(?<!\w)(?:{alternatives})(?!\w)", flags=re.IGNORECASE)


def mask_protected(text: str, protected_terms: Iterable[str] = ()) -> str:
    """Che nội dung không nên lint nhưng giữ nguyên newline và vị trí ký tự."""
    protected_re = _compile_protected_terms(protected_terms)
    output: list[str] = []
    in_fence = False
    fence_char = ""
    fence_length = 0
    for line in text.splitlines(keepends=True):
        fence = FENCE_RE.match(line)
        if fence:
            marker = fence.group(2)
            info = fence.group(3)
            if not in_fence:
                output.append(_blank_keep_newlines(line))
                in_fence = True
                fence_char = marker[0]
                fence_length = len(marker)
                continue
            if (
                marker[0] == fence_char
                and len(marker) >= fence_length
                and info.strip() == ""
            ):
                output.append(_blank_keep_newlines(line))
                in_fence = False
                fence_char = ""
                fence_length = 0
                continue
        if in_fence:
            output.append(_blank_keep_newlines(line))
            continue
        masked = INLINE_CODE_RE.sub(lambda match: " " * len(match.group(0)), line)
        masked = _mask_urls(masked)
        masked = _mask_markdown_link_targets(masked)
        for expression in (
            EMAIL_RE,
            FILENAME_RE,
            BARE_DOMAIN_RE,
            DOTFILE_EXT_RE,
            ABBREV_RE,
            IDENTIFIER_RE,
        ):
            masked = expression.sub(lambda match: " " * len(match.group(0)), masked)
        if protected_re is not None:
            masked = protected_re.sub(lambda match: " " * len(match.group(0)), masked)
        output.append(masked)
    return "".join(output)


def _url_end(text: str, body_start: int) -> int:
    index = body_start
    depth = 0
    while index < len(text):
        char = text[index]
        if char.isspace() or char in URL_STOP_CHARS:
            break
        if char == "[":
            close = text.find("]", index + 1)
            if close != -1 and ":" in text[index + 1 : close]:
                index = close + 1
                continue
        if char == "(":
            depth += 1
        elif char == ")":
            if depth == 0:
                break
            depth -= 1
        elif char == "]" and depth == 0:
            break
        index += 1
    return index


def _mask_urls(text: str) -> str:
    chars = list(text)
    for match in URL_START_RE.finditer(text):
        end = _url_end(text, match.end())
        for index in range(match.start(), end):
            chars[index] = " "
    return "".join(chars)


def _mask_markdown_link_targets(line: str) -> str:
    chars = list(line)
    for match in MARKDOWN_LINK_TARGET_RE.finditer(line):
        target = match.group(1)
        if (
            target.startswith(("#", "/", "."))
            or "/" in target
            or "." in target
            or _MARKDOWN_LINK_SIMPLE_RE.match(target)
        ):
            for index in range(match.start(1), match.end(1)):
                chars[index] = " "
    return "".join(chars)


def _location(text: str, start: int) -> tuple[int, int]:
    line = text.count("\n", 0, start) + 1
    previous_newline = text.rfind("\n", 0, start)
    return line, start - previous_newline


def _excerpt(text: str, start: int, end: int, limit: int = 100) -> str:
    line_start = text.rfind("\n", 0, start) + 1
    line_end = text.find("\n", end)
    if line_end < 0:
        line_end = len(text)
    line = text[line_start:line_end]
    leading = len(line) - len(line.lstrip())
    excerpt = line.strip()
    relative_start = max(0, start - line_start - leading)
    relative_end = min(len(excerpt), end - line_start - leading)
    if len(excerpt) <= limit:
        return excerpt

    matched_length = max(1, relative_end - relative_start)
    if matched_length > limit:
        matched = excerpt[relative_start:relative_end].strip()
        left_length = (limit - 1) // 2
        right_length = limit - 1 - left_length
        return matched[:left_length] + "…" + matched[-right_length:]

    context_budget = max(0, limit - min(matched_length, limit) - 2)
    left_context = min(relative_start, context_budget // 2)
    right_context = min(len(excerpt) - relative_end, context_budget - left_context)
    remaining = context_budget - left_context - right_context
    if remaining:
        extra_left = min(relative_start - left_context, remaining)
        left_context += extra_left
        remaining -= extra_left
        right_context += min(len(excerpt) - relative_end - right_context, remaining)

    clip_start = relative_start - left_context
    clip_end = relative_end + right_context
    prefix = "…" if clip_start > 0 else ""
    suffix = "…" if clip_end < len(excerpt) else ""
    return prefix + excerpt[clip_start:clip_end].strip() + suffix


def _occurrence(text: str, start: int, end: int) -> dict[str, Any]:
    line, column = _location(text, start)
    return {
        "line": line,
        "column": column,
        "excerpt": _excerpt(text, start, end),
        "matched_text": text[start:end],
    }


def _issue(
    text: str,
    start: int,
    end: int,
    pattern: dict[str, Any],
    message: str | None = None,
    suggestion: str | None = None,
    occurrence_spans: list[tuple[int, int]] | None = None,
) -> dict[str, Any]:
    spans = occurrence_spans or [(start, end)]
    occurrences = [_occurrence(text, span_start, span_end) for span_start, span_end in spans]
    first = occurrences[0]
    return {
        "pattern_id": pattern["id"],
        "finding_type": pattern["finding_type"],
        "severity": pattern["severity"],
        "confidence": pattern["confidence"],
        "scope": pattern["scope"],
        "line": first["line"],
        "column": first["column"],
        "excerpt": first["excerpt"],
        "message": message or " ".join(pattern["summary"].split()),
        "suggestion": suggestion or pattern["rewrite_strategy"][0],
        "occurrences": occurrences,
    }


def _signal_matches(masked: str, pattern: dict[str, Any]) -> list[re.Match[str]]:
    matches: list[re.Match[str]] = []
    signals = pattern.get("signals", {})
    flags = 0 if pattern.get("case_sensitive", False) else re.IGNORECASE
    for phrase in signals.get("phrases", []):
        matches.extend(re.finditer(re.escape(phrase), masked, flags=flags))
    for expression in signals.get("regex", []):
        matches.extend(re.finditer(expression, masked, flags=flags))
    excluded = {phrase.casefold() for phrase in signals.get("exclude_phrases", [])}
    matches = [match for match in matches if match.group(0).casefold() not in excluded]
    unique = {(match.start(), match.end()): match for match in matches}
    return [unique[key] for key in sorted(unique)]


def _paragraph_ranges(text: str) -> list[tuple[int, int]]:
    ranges: list[tuple[int, int]] = []
    start = 0
    for match in re.finditer(r"\n[ \t]*\n", text):
        ranges.append((start, match.start()))
        start = match.end()
    ranges.append((start, len(text)))
    return [
        (span_start, span_end)
        for span_start, span_end in ranges
        if text[span_start:span_end].strip()
    ]


def _line_at(text: str, index: int) -> str:
    line_start = text.rfind("\n", 0, index) + 1
    line_end = text.find("\n", index)
    if line_end < 0:
        line_end = len(text)
    return text[line_start:line_end]


def _is_list_item(text: str, index: int) -> bool:
    return bool(LIST_PREFIX_RE.match(_line_at(text, index)))


def _emit_catalog_group(
    text: str,
    pattern: dict[str, Any],
    ordered: list[re.Match[str]],
) -> list[dict[str, Any]]:
    threshold = pattern.get("min_occurrences", 1)
    if len(ordered) < threshold:
        return []
    aggregation = pattern.get("aggregation", "single")
    if aggregation == "single":
        return [_issue(text, match.start(), match.end(), pattern) for match in ordered]
    first = ordered[0]
    return [
        _issue(
            text,
            first.start(),
            first.end(),
            pattern,
            occurrence_spans=[(match.start(), match.end()) for match in ordered],
        )
    ]


def _catalog_issues(
    text: str,
    masked: str,
    pattern_dir: Any,
    skills: set[str] | None,
) -> list[dict[str, Any]]:
    issues: list[dict[str, Any]] = []
    paragraph_ranges = _paragraph_ranges(masked)
    for _, pattern in iter_patterns(pattern_dir):
        if skills and pattern["skill"] not in skills:
            continue
        if pattern["id"] in SPECIAL_PATTERN_IDS:
            continue
        ordered = _signal_matches(masked, pattern)
        if pattern["id"] == "VI-GRA-P01":
            for match in ordered:
                punct_pos = match.end() - 1
                if punct_pos < 1 or text[punct_pos - 1] not in (" ", "\t"):
                    continue
                actual_start = punct_pos - 1
                while actual_start > match.start() and text[actual_start - 1] in (" ", "\t"):
                    actual_start -= 1
                issues.append(_issue(text, actual_start, match.end(), pattern))
            continue
        if pattern["id"] == "VI-STY-F01":
            ordered = [
                match
                for match in ordered
                if not any(
                    line.lstrip().startswith(("```", "~~~", "|"))
                    for line in text[match.start() : match.end()].splitlines()
                )
            ]
        if pattern.get("scope") == "paragraph":
            for start, end in paragraph_ranges:
                local = [match for match in ordered if start <= match.start() < end]
                if pattern["id"] in {"VI-HUM-S03", "VI-STY-F04"}:
                    local = [
                        match
                        for match in local
                        if not _is_list_item(masked, match.start())
                    ]
                issues.extend(_emit_catalog_group(text, pattern, local))
            continue
        issues.extend(_emit_catalog_group(text, pattern, ordered))
    return issues


def _sentences(masked: str) -> list[tuple[re.Match[str], list[str]]]:
    output: list[tuple[re.Match[str], list[str]]] = []
    for match in SENTENCE_RE.finditer(masked):
        words = WORD_RE.findall(match.group(0))
        if words:
            output.append((match, words))
    return output


def _repeated_opening_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    sentences = _sentences(masked)
    issues: list[dict[str, Any]] = []
    for paragraph_start, paragraph_end in _paragraph_ranges(masked):
        local = [
            item
            for item in sentences
            if paragraph_start <= item[0].start() < paragraph_end
        ]
        for index in range(len(local) - 2):
            window = local[index : index + 3]
            if all(_is_list_item(masked, sentence_match.start()) for sentence_match, _ in window):
                continue
            openings = [words[0].casefold() for _, words in window]
            if len(set(openings)) != 1:
                continue
            match = window[0][0]
            issues.append(
                _issue(
                    text,
                    match.start(),
                    match.end(),
                    patterns["VI-HUM-S01"],
                    f"Ba câu liên tiếp cùng mở đầu bằng “{openings[0]}”.",
                    "Đổi chủ thể hoặc gộp câu nếu quan hệ giữa các ý cho phép.",
                    occurrence_spans=[
                        (sentence_match.start(), sentence_match.start() + len(words[0]))
                        for sentence_match, words in window
                    ],
                )
            )
    return issues


def _uniform_coefficient(lengths: list[int]) -> float:
    """Tính hệ số biến thiên độ dài câu trong một cửa sổ."""
    average = sum(lengths) / len(lengths)
    if not average:
        return 1.0
    variance = sum((length - average) ** 2 for length in lengths) / len(lengths)
    return math.sqrt(variance) / average


def _uniform_length_issue(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    sentences = _sentences(masked)
    long_sentences = [
        (sentence_match, words)
        for sentence_match, words in sentences
        if len(words) >= 6 and not _is_list_item(masked, sentence_match.start())
    ]
    suggestion = "Đọc thành tiếng và chỉ tách hoặc gộp câu khi nhịp đều làm ý khó theo dõi."
    for paragraph_start, paragraph_end in _paragraph_ranges(masked):
        local = [
            item
            for item in long_sentences
            if paragraph_start <= item[0].start() < paragraph_end
        ]
        for index in range(len(local) - 4):
            window = local[index : index + 5]
            lengths = [len(words) for _, words in window]
            if _uniform_coefficient(lengths) < 0.16:
                return [
                    _issue(
                        text,
                        window[0][0].start(),
                        window[-1][0].end(),
                        patterns["VI-HUM-S04"],
                        (
                            "Độ dài của ít nhất năm câu liên tiếp gần như đồng đều; "
                            "đây chỉ là tín hiệu cần đọc lại."
                        ),
                        suggestion,
                        occurrence_spans=[(window[0][0].start(), window[0][0].end())],
                    )
                ]
    if len(long_sentences) < 5:
        return []
    lengths = [len(words) for _, words in long_sentences]
    if _uniform_coefficient(lengths) >= 0.16:
        return []
    return [
        _issue(
            text,
            long_sentences[0][0].start(),
            long_sentences[-1][0].end(),
            patterns["VI-HUM-S04"],
            "Độ dài của ít nhất năm câu gần như đồng đều; đây chỉ là tín hiệu cần đọc lại.",
            suggestion,
            occurrence_spans=[(long_sentences[0][0].start(), long_sentences[0][0].end())],
        )
    ]


_BROETRY_SKIP_PREFIX_RE = re.compile(
    r"^(?:#|[-*+–—>]|\d+[.)]|[A-ZÀ-Ỹ][\wÀ-ỹĐđ ]{0,15}:)"
)


def _staccato_paragraph_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns.get("VI-HUM-S07")
    if pattern is None:
        return []
    issues: list[dict[str, Any]] = []
    run: list[tuple[int, int]] = []

    def flush_run() -> None:
        if len(run) < pattern.get("min_occurrences", 4):
            return
        issues.append(
            _issue(
                text,
                run[0][0],
                run[-1][1],
                pattern,
                occurrence_spans=list(run),
            )
        )

    for start, end in _paragraph_ranges(masked):
        para_masked = masked[start:end].strip()
        para_orig = text[start:end].strip()
        if not para_masked or not para_orig:
            flush_run()
            run = []
            continue
        if "\n" in para_orig or _BROETRY_SKIP_PREFIX_RE.match(para_orig):
            flush_run()
            run = []
            continue
        sents = _sentences(masked[start:end])
        if (
            len(sents) == 1
            and 3 <= len(sents[0][1]) <= 14
            and para_orig[-1] in ".!?"
        ):
            run.append((start, end))
        else:
            flush_run()
            run = []
    flush_run()
    return issues


def _is_reflexive_minh(lower: str, start: int) -> bool:
    """Loại trừ 'mình' trong cụm phản thân hoặc 'chúng mình'."""
    before = lower[:start]
    if not before or before[-1] not in (" ", "\t", "\u00a0", "\u202f"):
        return False
    prev_words = WORD_RE.findall(before.rsplit("\n", 1)[-1])
    return bool(prev_words and prev_words[-1] in REFLEXIVE_MINH_PREV_WORDS)


def _pronoun_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    issues: list[dict[str, Any]] = []
    lower = masked.casefold()
    for group in PRONOUN_GROUPS:
        alternatives = "|".join(
            re.escape(pronoun) for pronoun in sorted(group, key=len, reverse=True)
        )
        raw_matches = re.finditer(rf"(?<!\w)(?:{alternatives})(?!\w)", lower)
        matches = [
            match
            for match in raw_matches
            if not (match.group(0) == "mình" and _is_reflexive_minh(lower, match.start()))
        ]
        matched_pronouns = {match.group(0) for match in matches}
        present = [pronoun for pronoun in group if pronoun in matched_pronouns]
        if len(present) < 2 or len(matches) < 3:
            continue
        first = matches[0]
        issues.append(
            _issue(
                text,
                first.start(),
                first.end(),
                patterns["VI-STY-P01"],
                f"Đại từ có thể chưa nhất quán: {', '.join(present)}.",
                "Chọn cách xưng hô theo quan hệ với độc giả rồi rà toàn văn.",
                occurrence_spans=[(match.start(), match.end()) for match in matches],
            )
        )
    return issues


def _terminology_consistency_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-STY-T01"]
    matches = _signal_matches(masked, pattern)
    variants = {" ".join(match.group(0).casefold().split()) for match in matches}
    if len(matches) < pattern.get("min_occurrences", 1) or len(variants) < 2:
        return []
    first = matches[0]
    return [
        _issue(
            text,
            first.start(),
            first.end(),
            pattern,
            f"Thuật ngữ có thể chưa nhất quán: {', '.join(sorted(variants))}.",
            occurrence_spans=[(match.start(), match.end()) for match in matches],
        )
    ]


def _percentage_consistency_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-STY-N02"]
    matches = _signal_matches(masked, pattern)
    spacing_styles = {bool(re.search(r"\s+%$", match.group(0))) for match in matches}
    if len(matches) < pattern.get("min_occurrences", 1) or len(spacing_styles) < 2:
        return []
    first = matches[0]
    return [
        _issue(
            text,
            first.start(),
            first.end(),
            pattern,
            occurrence_spans=[(match.start(), match.end()) for match in matches],
        )
    ]


def _is_emphasis_context(masked: str, match: re.Match[str]) -> bool:
    """Kiểm tra xem từ viết hoa có nằm trong ngữ cảnh nhấn mạnh (CTA, banner, quảng cáo) không.

    Heuristic: nếu gần đó (cùng dòng/cùng câu) có từ viết hoa khác chứa dấu tiếng Việt,
    hoặc có nhiều từ viết hoa liên tiếp, thì đây là cụm nhấn mạnh.
    """
    # Lấy ranh giới dòng/câu chứa match
    line_start = masked.rfind("\n", 0, match.start()) + 1
    line_end = masked.find("\n", match.end())
    if line_end < 0:
        line_end = len(masked)
    line = masked[line_start:line_end]

    # Tìm tất cả từ viết hoa 2+ ký tự trên cùng dòng
    upper_words = re.findall(r"[A-ZĐÀ-Ỹ]{2,}", line)
    if len(upper_words) < 2:
        return False

    # Nếu bất kỳ từ viết hoa nào trên cùng dòng chứa dấu tiếng Việt → cụm nhấn mạnh
    for word in upper_words:
        if word != match.group(0) and _VIETNAMESE_VOWEL_MARKS_RE.search(word):
            return True

    return False


def _is_in_quoted_text(text: str, match: re.Match[str]) -> bool:
    """Kiểm tra xem match có nằm trong ngoặc kép/quote không."""
    before = text[: match.start()]
    if before.count('"') % 2 == 1:
        return True
    return before.count(SMART_QUOTE_OPEN) > before.count(SMART_QUOTE_CLOSE)


def _acronym_definition_offsets(masked: str) -> dict[str, int]:
    defined: dict[str, int] = {}
    for match in re.finditer(
        r"\b[\wÀ-ỹĐđ]+(?:\s+[\wÀ-ỹĐđ]+){1,12}\s+\(([A-ZĐ]{3,6})\)",
        masked,
    ):
        defined.setdefault(match.group(1), match.start(1))
    for match in re.finditer(
        r"\b([A-ZĐ]{3,6})\s+\((?:[\wÀ-ỹĐđ]+(?:\s+[\wÀ-ỹĐđ]+)+)\)",
        masked,
    ):
        defined.setdefault(match.group(1), match.start(1))
    return defined


def _acronym_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
    allowed_acronyms: frozenset[str] = frozenset(),
) -> list[dict[str, Any]]:
    pattern = patterns["VI-STY-T02"]
    defined = _acronym_definition_offsets(masked)
    issues: list[dict[str, Any]] = []
    for match in _signal_matches(masked, pattern):
        word = match.group(0)
        if word in allowed_acronyms:
            continue
        # Từ chứa nguyên âm có dấu tiếng Việt → viết hoa nhấn mạnh, không phải viết tắt
        if _VIETNAMESE_VOWEL_MARKS_RE.search(word):
            continue
        # Từ viết hoa nằm trong ngữ cảnh cụm nhấn mạnh (cùng dòng có từ viết hoa tiếng Việt khác)
        if _is_emphasis_context(masked, match):
            continue
        # Từ nằm trong ngoặc kép (quote, slogan) → skip
        if _is_in_quoted_text(text, match):
            continue
        defined_at = defined.get(word)
        if defined_at is not None and match.start() >= defined_at:
            continue
        is_parenthesized = (
            match.start() > 0
            and match.end() < len(masked)
            and masked[match.start() - 1] == "("
            and masked[match.end()] == ")"
        )
        sentence_start = max(
            masked.rfind(".", 0, match.start()),
            masked.rfind("!", 0, match.start()),
            masked.rfind("?", 0, match.start()),
            masked.rfind("\n", 0, match.start()),
        )
        expansion = masked[sentence_start + 1 : match.start() - 1]
        is_first_definition = is_parenthesized and len(WORD_RE.findall(expansion)) >= 2
        if not is_first_definition:
            issues.append(_issue(text, match.start(), match.end(), pattern))
    return issues


def _sentence_tail(masked: str, start: int) -> str:
    tail = masked[start:]
    cut = len(tail)
    for separator in ".!?\n":
        index = tail.find(separator)
        if 0 <= index < cut:
            cut = index
    return tail[:cut]


def _redundant_connector_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-GRA-C06"]
    issues: list[dict[str, Any]] = []
    for match in re.finditer(r"\bvì vậy\s*,?\s+nên\b", masked, flags=re.IGNORECASE):
        words = WORD_RE.findall(_sentence_tail(masked, match.end()))[:7]
        lowered = [word.casefold() for word in words]
        matched_subject = next(
            (
                subject
                for subject in RESULT_SUBJECTS
                if tuple(lowered[: len(subject)]) == subject
            ),
            (),
        )
        if not matched_subject:
            continue
        predicate = lowered[len(matched_subject) :]
        if matched_subject == ("nhóm",):
            has_aux = bool(
                predicate
                and (
                    predicate[0] in RESULT_AUXILIARIES
                    or (
                        predicate[0] in {"này", "đó", "ấy"}
                        and len(predicate) > 1
                        and predicate[1] in RESULT_AUXILIARIES
                    )
                )
            )
        else:
            has_aux = any(word in RESULT_AUXILIARIES for word in predicate[:4])
        if not has_aux:
            continue
        issues.append(_issue(text, match.start(), match.end(), pattern))
    return issues


def _repeated_word_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-GRA-L01"]
    issues: list[dict[str, Any]] = []
    for match in _signal_matches(masked, pattern):
        word = match.group(1) if match.lastindex else match.group(0).split()[0]
        if word.casefold() not in REPEATED_FUNCTION_WORDS:
            continue
        issues.append(_issue(text, match.start(), match.end(), pattern))
    return issues


def _balance_scan_text(masked: str) -> str:
    lines: list[str] = []
    for line in masked.splitlines(keepends=True):
        match = LIST_PREFIX_RE.match(line)
        if not match:
            lines.append(line)
            continue
        prefix = "".join(" " if char in ".)" else char for char in line[: match.end()])
        lines.append(prefix + line[match.end() :])
    return "".join(lines)


def _first_unbalanced_delimiter(text: str, opener: str, closer: str) -> int:
    if opener == closer:
        stack: list[int] = []
        for index, char in enumerate(text):
            if char != opener:
                continue
            if stack:
                stack.pop()
            else:
                stack.append(index)
        return stack[0] if stack else -1

    stack = []
    extra_closer = -1
    for index, char in enumerate(text):
        if char == opener:
            stack.append(index)
        elif char == closer:
            if stack:
                stack.pop()
            elif extra_closer < 0:
                extra_closer = index
    if stack:
        start = stack[0]
        if extra_closer < 0 or start < extra_closer:
            return start
    return extra_closer


def _unbalanced_delimiter_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-GRA-P04"]
    scanned = _balance_scan_text(masked)
    issues: list[dict[str, Any]] = []
    checks = (
        ('"', '"', 'Ngoặc kép ASCII " không cân.'),
        (SMART_QUOTE_OPEN, SMART_QUOTE_CLOSE, "Ngoặc kép cong “ ” không cân."),
        ("«", "»", "Ngoặc kép « » không cân."),
        ("(", ")", "Ngoặc đơn không cân."),
        ("[", "]", "Ngoặc vuông không cân."),
    )
    for opener, closer, message in checks:
        start = _first_unbalanced_delimiter(scanned, opener, closer)
        if start < 0:
            continue
        issues.append(
            _issue(
                text,
                start,
                start + 1,
                pattern,
                message,
                "Đánh dấu để người viết kiểm tra; không tự thêm dấu đóng.",
            )
        )
    return issues


def _administrative_stack_issues(
    text: str,
    masked: str,
    patterns: dict[str, dict[str, Any]],
) -> list[dict[str, Any]]:
    pattern = patterns["VI-TRA-S05"]
    matches = _signal_matches(masked, pattern)
    threshold = pattern.get("min_occurrences", 1)
    issues: list[dict[str, Any]] = []
    for sentence_match, _ in _sentences(masked):
        sentence_matches = [
            match
            for match in matches
            if sentence_match.start() <= match.start() < sentence_match.end()
        ]
        if len(sentence_matches) < threshold:
            continue
        first = sentence_matches[0]
        issues.append(
            _issue(
                text,
                first.start(),
                first.end(),
                pattern,
                occurrence_spans=[
                    (match.start(), match.end()) for match in sentence_matches
                ],
            )
        )
    return issues


def _synthetic_pattern(
    pattern_id: str,
    severity: str,
    summary: str,
    suggestion: str,
) -> dict[str, Any]:
    return {
        "id": pattern_id,
        "finding_type": "preference",
        "severity": severity,
        "confidence": "high",
        "scope": "phrase",
        "summary": summary,
        "rewrite_strategy": [suggestion],
    }


def _glossary_issues(
    text: str,
    masked: str,
    rules: tuple[GlossaryRule, ...],
) -> list[dict[str, Any]]:
    if not rules:
        return []
    issues: list[dict[str, Any]] = []
    for rule in rules:
        avoid_terms = sorted(rule.avoid, key=len, reverse=True)
        alternatives = "|".join(re.escape(term) for term in avoid_terms)
        flags = 0 if rule.case_sensitive else re.IGNORECASE
        expression = re.compile(rf"(?<!\w)(?:{alternatives})(?!\w)", flags=flags)
        pattern = _synthetic_pattern(
            "VI-CFG-G01",
            "medium",
            f"Thuật ngữ chưa khớp glossary dự án: ưu tiên “{rule.preferred}”.",
            f"Thay bằng “{rule.preferred}” theo glossary dự án.",
        )
        for match in expression.finditer(masked):
            matched = text[match.start() : match.end()]
            note = f" {rule.note}" if rule.note else ""
            message = (
                f"Thuật ngữ chưa khớp glossary dự án: "
                f"dùng “{rule.preferred}” thay cho “{matched}”.{note}"
            )
            issues.append(
                _issue(text, match.start(), match.end(), pattern, message=message)
            )
    return issues


def _project_pronoun_issues(
    text: str,
    masked: str,
    policy: PronounPolicy,
) -> list[dict[str, Any]]:
    if not policy.avoid:
        return []
    pattern = _synthetic_pattern(
        "VI-CFG-P01",
        "low",
        "Xưng hô chưa khớp quy ước dự án.",
        "Đổi sang đại từ theo quy ước dự án.",
    )
    lower = masked.casefold()
    avoid_terms = sorted(
        {term.casefold() for term in policy.avoid}, key=len, reverse=True
    )
    alternatives = "|".join(re.escape(term) for term in avoid_terms)
    preferred_note = (
        f"; ưu tiên: {', '.join(policy.preferred)}." if policy.preferred else "."
    )
    issues: list[dict[str, Any]] = []
    for match in re.finditer(rf"(?<!\w)(?:{alternatives})(?!\w)", lower):
        if match.group(0) == "mình" and _is_reflexive_minh(lower, match.start()):
            continue
        matched = text[match.start() : match.end()]
        message = f"Xưng hô chưa khớp quy ước dự án: tránh “{matched}”{preferred_note}"
        issues.append(
            _issue(text, match.start(), match.end(), pattern, message=message)
        )
    return issues


def lint_text(
    text: str,
    skills: set[str] | None = None,
    pattern_dir: Any | None = None,
    config: LintConfig | None = None,
) -> list[dict[str, Any]]:
    directory = pattern_dir or data_location("patterns")
    patterns = pattern_index(directory)
    effective_skills = skills or (
        set(config.skills) if config and config.skills else None
    )
    protected_terms = config.protected_terms if config else ()
    allowed_acronyms = config.allowed_acronyms if config else frozenset()
    masked = mask_protected(text, protected_terms=protected_terms)
    issues = _catalog_issues(text, masked, directory, effective_skills)
    if not effective_skills or "humanizer-vi" in effective_skills:
        issues.extend(_repeated_opening_issues(text, masked, patterns))
        issues.extend(_uniform_length_issue(text, masked, patterns))
        issues.extend(_staccato_paragraph_issues(text, masked, patterns))
    if not effective_skills or "grammar-checker-vi" in effective_skills:
        issues.extend(_redundant_connector_issues(text, masked, patterns))
        issues.extend(_repeated_word_issues(text, masked, patterns))
        issues.extend(_unbalanced_delimiter_issues(text, masked, patterns))
    if not effective_skills or "style-guide-vi" in effective_skills:
        issues.extend(_pronoun_issues(text, masked, patterns))
        issues.extend(_terminology_consistency_issues(text, masked, patterns))
        issues.extend(_percentage_consistency_issues(text, masked, patterns))
        issues.extend(
            _acronym_issues(
                text, masked, patterns, allowed_acronyms=allowed_acronyms
            )
        )
        if config is not None:
            issues.extend(_glossary_issues(text, masked, config.glossary))
            issues.extend(_project_pronoun_issues(text, masked, config.pronouns))
    if not effective_skills or "translationese-cleaner-vi" in effective_skills:
        issues.extend(_administrative_stack_issues(text, masked, patterns))
    disabled = config.disabled_patterns if config else frozenset()
    unique: dict[tuple[str, int, int], dict[str, Any]] = {}
    for issue in issues:
        if issue["pattern_id"] in disabled:
            continue
        key = (issue["pattern_id"], issue["line"], issue["column"])
        unique[key] = issue
    return sorted(
        unique.values(),
        key=lambda item: (item["line"], item["column"], SEVERITY_ORDER[item["severity"]]),
    )


def lint_file(
    path: Path,
    skills: set[str] | None = None,
    pattern_dir: Any | None = None,
    config: LintConfig | None = None,
) -> dict[str, Any]:
    issues = lint_text(
        path.read_text(encoding="utf-8"),
        skills=skills,
        pattern_dir=pattern_dir,
        config=config,
    )
    counts = Counter(issue["finding_type"] for issue in issues)
    return {
        "file": str(path),
        "summary": {
            "total": len(issues),
            **{finding_type: counts[finding_type] for finding_type in FINDING_TYPES},
            "note": "Số phát hiện cần review, không phải xác suất văn bản do AI tạo.",
        },
        "issues": issues,
    }


def _paths(target: Path, recursive: bool) -> Iterable[Path]:
    if target.is_file():
        yield target
    elif target.is_dir() and recursive:
        for path in sorted(target.rglob("*")):
            if path.is_file() and path.suffix.lower() in {".md", ".txt"}:
                yield path
    else:
        raise ValueError("đường dẫn phải là file, hoặc dùng --recursive với thư mục")


def _collect_paths(targets: list[Path], recursive: bool) -> list[Path]:
    collected: list[Path] = []
    seen: set[Path] = set()
    for target in targets:
        for path in _paths(target, recursive):
            resolved = path.resolve()
            if resolved in seen:
                continue
            seen.add(resolved)
            collected.append(path)
    return collected


def _print_text(result: dict[str, Any]) -> None:
    print(f"{result['file']}: {result['summary']['total']} phát hiện cần review")
    for issue in result["issues"]:
        label = issue["finding_type"].upper()
        print(
            f"  {issue['line']}:{issue['column']} {label} {issue['severity']} "
            f"{issue['pattern_id']} {issue['message']}"
        )


def _escape_github_data(value: str) -> str:
    return value.replace("%", "%25").replace("\r", "%0D").replace("\n", "%0A")


def _escape_github_property(value: str) -> str:
    return _escape_github_data(value).replace(":", "%3A").replace(",", "%2C")


def _print_github(result: dict[str, Any]) -> None:
    level_map = {"error": "error", "warning": "warning"}
    file_prop = _escape_github_property(result["file"])
    for issue in result["issues"]:
        finding_type = issue["finding_type"]
        level = level_map.get(finding_type, "notice")
        title = _escape_github_property(f"{issue['pattern_id']} ({finding_type})")
        suggestion = issue.get("suggestion")
        body_text = (
            f"{issue['message']} Gợi ý: {suggestion}" if suggestion else issue["message"]
        )
        body = _escape_github_data(body_text)
        print(
            f"::{level} file={file_prop},line={issue['line']},col={issue['column']},"
            f"title={title}::{body}"
        )


def _should_fail(results: list[dict[str, Any]], fail_on: str) -> bool:
    if fail_on == "never":
        return False
    if fail_on == "error":
        return any(result["summary"]["error"] > 0 for result in results)
    if fail_on == "warning":
        return any(
            result["summary"]["error"] > 0 or result["summary"]["warning"] > 0
            for result in results
        )
    return any(result["summary"]["total"] > 0 for result in results)


def _resolve_config_for(
    path: Path,
    args: argparse.Namespace,
    explicit_config: LintConfig | None,
    cache: dict[Path, LintConfig],
) -> LintConfig | None:
    if args.config is not None:
        return explicit_config
    if args.no_config:
        return None
    discovered = discover_config(path)
    if discovered is None:
        return None
    resolved = discovered.resolve()
    if resolved not in cache:
        cache[resolved] = load_config(resolved)
    return cache[resolved]


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Lint heuristic bề mặt cho tiếng Việt; không phải công cụ phát hiện AI"
    )
    parser.add_argument("paths", type=Path, nargs="+", metavar="PATH")
    parser.add_argument(
        "--root",
        type=Path,
        help="Repository chứa patterns/; mặc định tự phát hiện",
    )
    parser.add_argument("--format", choices=("text", "json", "github"), default="text")
    parser.add_argument("--recursive", action="store_true")
    parser.add_argument("--skill", action="append", dest="skills")
    parser.add_argument(
        "--fail-on",
        choices=("any", "error", "warning", "never"),
        default="any",
        help="Ngưỡng thoát mã 1: any (mặc định), error, warning hoặc never",
    )
    config_group = parser.add_mutually_exclusive_group()
    config_group.add_argument(
        "--config",
        type=Path,
        help="File cấu hình .viet-writing.yml cho glossary và style guide",
    )
    config_group.add_argument(
        "--no-config",
        action="store_true",
        help="Bỏ qua file cấu hình .viet-writing.yml tự động phát hiện",
    )
    args = parser.parse_args(argv)
    try:
        root = repository_root(args.root)
        pattern_dir = data_location("patterns", root)
        explicit_config = load_config(args.config) if args.config is not None else None
        config_cache: dict[Path, LintConfig] = {}
        selected_skills = set(args.skills) if args.skills else None
        target_paths = _collect_paths(args.paths, args.recursive)
        results = [
            lint_file(
                path,
                selected_skills,
                pattern_dir,
                config=_resolve_config_for(path, args, explicit_config, config_cache),
            )
            for path in target_paths
        ]
    except (OSError, UnicodeError, ValueError) as exc:
        print(f"Lỗi: {exc}", file=sys.stderr)
        return 2
    if args.format == "json":
        payload = results[0] if len(results) == 1 else results
        print(json.dumps(payload, ensure_ascii=False, indent=2))
    elif args.format == "github":
        for result in results:
            _print_github(result)
    else:
        for result in results:
            _print_text(result)
    return 1 if _should_fail(results, args.fail_on) else 0


if __name__ == "__main__":
    raise SystemExit(main())
