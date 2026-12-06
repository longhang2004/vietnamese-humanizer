import importlib
import json
from pathlib import Path

import pytest
import yaml

from vietnamese_writing_skills.cli.lint import lint_file, lint_text, main, mask_protected

ROOT = Path(__file__).resolve().parents[1]


def ids(text: str, skill: str | None = None) -> list[str]:
    skills = {skill} if skill else None
    return [issue["pattern_id"] for issue in lint_text(text, skills)]


def test_code_block_is_ignored() -> None:
    text = "Trước.\n```text\nmở khóa tiềm năng\n```\nSau.\n"
    assert "VI-TRA-L01" not in ids(text, "translationese-cleaner-vi")


def test_inline_code_and_url_keep_length() -> None:
    text = "Mở `thực hiện việc` rồi xem https://example.com/a,b."
    masked = mask_protected(text)
    assert len(masked) == len(text)
    assert "thực hiện việc" not in masked
    assert "https://" not in masked


def test_line_and_column_are_correct() -> None:
    text = "Dòng một.\nDòng hai.\n  Nhóm thực hiện việc kiểm tra.\n"
    issues = lint_text(text, {"translationese-cleaner-vi"})
    target = next(issue for issue in issues if issue["pattern_id"] == "VI-TRA-S02")
    assert (target["line"], target["column"]) == (3, 8)


def test_density_pattern_needs_two_occurrences() -> None:
    once = "Công cụ đóng vai trò quan trọng trong việc kiểm tra dữ liệu."
    twice = once + "\nNhóm đóng vai trò chính trong việc rà soát kết quả."
    assert "VI-HUM-L01" not in ids(once, "humanizer-vi")
    findings = [
        issue
        for issue in lint_text(twice, {"humanizer-vi"})
        if issue["pattern_id"] == "VI-HUM-L01"
    ]
    assert len(findings) == 1
    assert len(findings[0]["occurrences"]) == 2


def test_sequence_pattern_needs_three_sentences() -> None:
    two = "Nhóm sửa lỗi. Nhóm viết test."
    three = two + " Nhóm cập nhật tài liệu."
    assert "VI-HUM-S01" not in ids(two, "humanizer-vi")
    findings = [
        issue
        for issue in lint_text(three, {"humanizer-vi"})
        if issue["pattern_id"] == "VI-HUM-S01"
    ]
    assert len(findings) == 1
    assert len(findings[0]["occurrences"]) == 3


def test_variance_detector_emits_one_finding_without_catalog_duplicate() -> None:
    text = (
        "Nhóm ghi nhận yêu cầu trong buổi sáng. "
        "Nhóm kiểm tra dữ liệu trong buổi trưa. "
        "Nhóm cập nhật kết quả trong buổi chiều. "
        "Nhóm gửi thông báo kết quả trong buổi tối. "
        "Nhóm lưu lại biên bản trong ngày mai."
    )
    findings = [
        issue
        for issue in lint_text(text, {"humanizer-vi"})
        if issue["pattern_id"] == "VI-HUM-S04"
    ]
    assert len(findings) == 1


def test_pronoun_document_consistency_is_found() -> None:
    text = "Bạn mở ứng dụng. Quý khách chọn Hồ sơ. Sau đó bạn nhấn Lưu."
    issues = lint_text(text, {"style-guide-vi"})
    findings = [issue for issue in issues if issue["pattern_id"] == "VI-STY-P01"]
    assert len(findings) == 1
    assert len(findings[0]["occurrences"]) == 3


def test_consistency_patterns_require_distinct_forms() -> None:
    assert "VI-STY-T01" not in ids(
        "Bạn đăng nhập rồi đăng nhập lại.", "style-guide-vi"
    )
    assert "VI-STY-N02" not in ids("Tỷ lệ A là 15%, tỷ lệ B là 20%.", "style-guide-vi")
    assert "VI-STY-P01" not in ids(
        "Chúng tôi đã kiểm tra và chúng tôi sẽ phản hồi khi chúng tôi hoàn tất.",
        "style-guide-vi",
    )

    terminology = lint_text(
        "Chọn Login rồi đăng nhập bằng email.", {"style-guide-vi"}
    )
    percentages = lint_text("Tỷ lệ A là 15%, tỷ lệ B là 20 %.", {"style-guide-vi"})
    assert len([issue for issue in terminology if issue["pattern_id"] == "VI-STY-T01"]) == 1
    assert len([issue for issue in percentages if issue["pattern_id"] == "VI-STY-N02"]) == 1


def test_count_pattern_is_one_finding_with_multiple_occurrences() -> None:
    text = (
        "Báo cáo được duyệt bởi quản lý. "
        "Thay đổi được triển khai bởi đội kỹ thuật."
    )
    findings = [
        issue
        for issue in lint_text(text, {"translationese-cleaner-vi"})
        if issue["pattern_id"] == "VI-TRA-S03"
    ]
    assert len(findings) == 1
    assert len(findings[0]["occurrences"]) == 2


def test_count_pattern_below_threshold_is_not_reported() -> None:
    text = "Báo cáo được duyệt bởi quản lý."
    assert "VI-TRA-S03" not in ids(text, "translationese-cleaner-vi")


def test_review_examples_have_expected_findings() -> None:
    marketing = (
        "Trong bối cảnh kỷ nguyên số không ngừng phát triển, giải pháp đột phá "
        "của chúng tôi mở ra một chương mới đầy hứa hẹn. Đây không chỉ là một "
        "sản phẩm, mà còn là minh chứng cho hành trình kiến tạo giá trị bền vững, "
        "giúp doanh nghiệp vươn tầm và chạm tới thành công."
    )
    passive = (
        "Một quyết định đã được thực hiện bởi ban quản lý nhằm cải thiện trải "
        "nghiệm của người dùng. Các thay đổi sẽ được triển khai bởi đội kỹ thuật "
        "trong tuần tới và phản hồi sẽ được thu thập từ khách hàng."
    )
    administrative = (
        "Việc thực hiện công tác rà soát và tiến hành đánh giá mức độ đáp ứng của "
        "hệ thống được tiến hành nhằm mục đích bảo đảm sự phù hợp trong quá trình "
        "vận hành và sử dụng thực tế."
    )
    grammar = (
        "Nhóm chúng tôi đã nghiên cứu rất kĩ vấn đề này. Tuy nhiên kết quả cho thấy "
        "phương án mới không những tiết kiệm chi phí nhưng còn giúp nhân viên xử lý "
        "công việc nhanh hơn. Vì vậy nên công ty sẽ áp dụng nó từ tháng sau."
    )
    style = (
        "Công ty sẽ ra mắt ứng dụng vào ngày 5/8/2026. App mới giúp người sử dụng "
        "quản lý hồ sơ cá nhân, trong khi người dùng cũng có thể gửi yêu cầu hỗ trợ "
        "qua Website. Chúng tôi dự kiến phục vụ khoảng 10 ngàn khách hàng trong năm "
        "đầu tiên."
    )
    clean = "Nhóm hoàn thành báo cáo hôm nay và sẽ gửi bản đã duyệt vào sáng mai."

    marketing_issues = lint_text(marketing)
    assert [issue["pattern_id"] for issue in marketing_issues].count("VI-HUM-L02") == 1
    assert "VI-STY-C01" not in [issue["pattern_id"] for issue in marketing_issues]

    passive_issues = lint_text(passive)
    passive_finding = next(
        issue for issue in passive_issues if issue["pattern_id"] == "VI-TRA-S03"
    )
    assert len(passive_finding["occurrences"]) == 2
    assert "VI-STY-C01" not in [issue["pattern_id"] for issue in passive_issues]

    assert "VI-TRA-S05" in [issue["pattern_id"] for issue in lint_text(administrative)]
    grammar_ids = [issue["pattern_id"] for issue in lint_text(grammar)]
    assert {"VI-GRA-C05", "VI-GRA-C06"}.issubset(grammar_ids)

    assert [issue["pattern_id"] for issue in lint_text(style)] == ["VI-STY-N03"]
    assert lint_text(clean) == []


def test_common_nouns_in_lowercase_do_not_trigger_capitalization() -> None:
    text = "Giải pháp này phục vụ khách hàng và cải thiện sản phẩm."
    assert "VI-STY-C01" not in ids(text, "style-guide-vi")


def test_sentence_scoped_patterns_do_not_cross_sentence_boundaries() -> None:
    grammar = "Không chỉ nhanh. Nhưng còn dễ dùng."
    humanizer = "Trong bối cảnh nhiều biến động. Hệ thống không ngừng phát triển."

    assert "VI-GRA-C05" not in ids(grammar, "grammar-checker-vi")
    assert "VI-HUM-L02" not in ids(humanizer, "humanizer-vi")


def test_redundant_connector_allows_optional_comma() -> None:
    assert "VI-GRA-C06" in ids("Ông đến muộn. Vì vậy, nên cuộc họp bị hoãn.")


def test_administrative_threshold_is_scoped_to_each_sentence() -> None:
    text = (
        "Việc thực hiện công tác rà soát đã hoàn tất. "
        "Đánh giá được tiến hành vào hôm qua."
    )
    assert "VI-TRA-S05" not in ids(text, "translationese-cleaner-vi")


def test_explained_acronym_is_not_reported() -> None:
    text = "Thỏa thuận mức dịch vụ (SLA) sẽ được rà trong cuộc họp."
    assert "VI-STY-T02" not in ids(text, "style-guide-vi")


def test_new_rules_ignore_protected_content() -> None:
    text = """```text
Không những nhanh nhưng còn dễ dùng. Vì vậy nên đổi.
Việc thực hiện công tác được tiến hành nhằm mục đích kiểm tra.
```
Giữ `Vì vậy nên` làm ví dụ, xem https://example.com/vi_vay_nen và biến vi_vay_nen.
"""
    protected_ids = {"VI-GRA-C05", "VI-GRA-C06", "VI-TRA-S05"}
    assert protected_ids.isdisjoint(ids(text))


def test_excerpt_contains_the_match_instead_of_only_the_line_start() -> None:
    text = "Mở đầu " + "rất dài " * 20 + "Giải Pháp" + " ở cuối câu."
    issue = next(
        issue
        for issue in lint_text(text, {"style-guide-vi"})
        if issue["pattern_id"] == "VI-STY-C01"
    )
    assert len(issue["excerpt"]) <= 100
    assert "Giải Pháp" in issue["excerpt"]
    assert issue["occurrences"][0]["matched_text"] == "Giải Pháp"


def test_excerpt_remains_bounded_when_match_is_longer_than_limit() -> None:
    text = "Không chỉ " + "rất dài " * 14 + "nhưng còn hữu ích."
    issue = next(issue for issue in lint_text(text) if issue["pattern_id"] == "VI-GRA-C05")

    assert len(issue["excerpt"]) <= 100
    assert len(issue["occurrences"][0]["matched_text"]) > 100


def test_catalog_examples_match_runtime_contract(
    monkeypatch: pytest.MonkeyPatch,
) -> None:
    lint_module = importlib.import_module("vietnamese_writing_skills.cli.lint")
    records: list[tuple[Path, dict]] = []
    for path in sorted((ROOT / "patterns").glob("*.yml")):
        document = yaml.safe_load(path.read_text(encoding="utf-8"))
        records.extend((path, pattern) for pattern in document["patterns"])

    index = {pattern["id"]: pattern for _, pattern in records}
    monkeypatch.setattr(lint_module, "iter_patterns", lambda _directory: iter(records))
    monkeypatch.setattr(lint_module, "pattern_index", lambda _directory=None: index)

    for _, pattern in records:
        pattern_id = pattern["id"]
        skill = {pattern["skill"]}
        bad_text = "\n".join(example["text"] for example in pattern["bad_examples"])
        bad_ids = {issue["pattern_id"] for issue in lint_module.lint_text(bad_text, skill)}
        assert pattern_id in bad_ids, f"{pattern_id} không bắt bad_examples trong catalog"

        for example in pattern["good_examples"]:
            good_ids = {
                issue["pattern_id"]
                for issue in lint_module.lint_text(example["text"], skill)
            }
            assert pattern_id not in good_ids, (
                f"{pattern_id} báo nhầm good_example: {example['text']}"
            )


def test_lexical_reduplication_is_not_reported() -> None:
    assert "VI-GRA-L01" not in ids("Hai tiến trình chạy song song và dữ liệu cập nhật dần dần.")


def test_common_acronym_is_not_reported() -> None:
    assert "VI-STY-T02" not in ids("API trả JSON.", "style-guide-vi")


def test_uppercase_vietnamese_emphasis_is_not_reported_as_acronym() -> None:
    """Từ tiếng Việt viết hoa nhấn mạnh (CTA, quảng cáo) không phải viết tắt."""
    # Từ có dấu tiếng Việt
    assert "VI-STY-T02" not in ids("Ưu đãi GIẢM GIÁ SỐC!", "style-guide-vi")
    # Từ không dấu nhưng nằm trong exclude_phrases
    assert "VI-STY-T02" not in ids("Nhận ưu đãi lên đến 40% NGAY TẠI ĐÂY!", "style-guide-vi")
    # Cụm viết hoa nhấn mạnh cùng dòng có từ có dấu
    assert "VI-STY-T02" not in ids("MUA NGAY SIÊU KHỦNG!", "style-guide-vi")
    # Viết tắt thật vẫn bị detect
    assert "VI-STY-T02" in ids("SLA sẽ được rà soát.", "style-guide-vi")


def test_vietnamese_administrative_acronyms_are_excluded() -> None:
    """Viết tắt hành chính VN phổ biến không trigger vì quá quen thuộc."""
    assert "VI-STY-T02" not in ids("UBND tỉnh đã phê duyệt.", "style-guide-vi")
    assert "VI-STY-T02" not in ids("CSGT xử lý vi phạm.", "style-guide-vi")
    assert "VI-STY-T02" not in ids("BHXH là bắt buộc.", "style-guide-vi")
    assert "VI-STY-T02" not in ids("CMND hoặc CCCD đều được.", "style-guide-vi")


def test_quoted_acronyms_are_not_reported() -> None:
    """Từ viết hoa trong ngoặc kép (slogan, quote) không trigger."""
    assert "VI-STY-T02" not in ids('"JUST DO IT" là slogan Nike.', "style-guide-vi")
    assert "VI-STY-T02" not in ids('"HELLO WORLD" trong code.', "style-guide-vi")
    assert "VI-STY-T02" not in ids('Slogan "KEEP CALM" đã nổi tiếng.', "style-guide-vi")
    assert "VI-STY-T02" not in ids("Slogan “KEEP CALM” đã nổi tiếng.", "style-guide-vi")


def test_previously_defined_acronym_is_not_reported_later() -> None:
    text = (
        "Thỏa thuận mức dịch vụ (SLA) được nêu ở đầu tài liệu. "
        "SLA vẫn được rà trong cuộc họp."
    )
    assert "VI-STY-T02" not in ids(text, "style-guide-vi")


def test_nested_four_backtick_fence_is_ignored() -> None:
    text = """Trước.

````markdown
```text
Nhóm sẽ sẽ gửi báo cáo.
```
````

Sau.
"""
    assert "VI-GRA-L01" not in ids(text, "grammar-checker-vi")


def test_density_signals_do_not_span_paragraphs_or_lists() -> None:
    split = (
        "Nhóm lưu log, đồng thời gửi cảnh báo.\n\n"
        "Qua đó quy trình rõ hơn.\n\n"
        "Từ đó chất lượng tăng."
    )
    listed = (
        "- Nhóm lưu log, đồng thời gửi cảnh báo.\n"
        "- Qua đó, quy trình rõ hơn.\n"
        "- Từ đó, chất lượng tăng."
    )
    together = (
        "Hệ thống lưu log, đồng thời gửi cảnh báo, qua đó giúp nhóm phản hồi, "
        "từ đó nâng cao chất lượng."
    )
    assert "VI-HUM-S03" not in ids(split, "humanizer-vi")
    assert "VI-HUM-S03" not in ids(listed, "humanizer-vi")
    assert "VI-HUM-S03" in ids(together, "humanizer-vi")


def test_repeated_opening_does_not_span_paragraphs_or_lists() -> None:
    split = (
        "Chúng tôi cập nhật phần mềm.\n\n"
        "Chúng tôi kiểm tra dữ liệu.\n\n"
        "Chúng tôi gửi báo cáo."
    )
    listed = (
        "- Chúng tôi cập nhật phần mềm.\n"
        "- Chúng tôi kiểm tra dữ liệu.\n"
        "- Chúng tôi gửi báo cáo."
    )
    prose = (
        "Chúng tôi cập nhật phần mềm. "
        "Chúng tôi kiểm tra dữ liệu. "
        "Chúng tôi gửi báo cáo."
    )
    assert "VI-HUM-S01" not in ids(split, "humanizer-vi")
    assert "VI-HUM-S01" not in ids(listed, "humanizer-vi")
    assert "VI-HUM-S01" in ids(prose, "humanizer-vi")


def test_nen_as_advice_is_not_redundant_connector() -> None:
    for text in (
        "Vì vậy, nên sao lưu dữ liệu trước khi nâng cấp.",
        "Vì vậy, nên chọn người có kinh nghiệm.",
        "Vì vậy, nên dùng máy có quạt.",
        "Vì vậy, nên nghỉ. Tôi sẽ quay lại.",
        "Vì vậy, nên chọn người đã làm việc ở đây.",
        "Vì vậy, nên chọn máy được bảo hành.",
        "Vì vậy, nên mua máy đang giảm giá.",
        "Vì vậy, nên thuê người đã có kinh nghiệm.",
        "Vì vậy, nên ưu tiên máy được bảo hành.",
        "Vì vậy, nên công bố bản đã duyệt.",
        "Vì vậy, nên công nhận người đã đóng góp.",
        "Vì vậy, nên dự thi khi đã chuẩn bị kỹ.",
    ):
        assert "VI-GRA-C06" not in ids(text, "grammar-checker-vi"), text
    assert "VI-GRA-C06" in ids(
        "Vì vậy nên công ty sẽ áp dụng phương án mới.",
        "grammar-checker-vi",
    )


def test_meaningful_reduplication_is_not_a_typo() -> None:
    assert "VI-GRA-L01" not in ids(
        "Người người, nhà nhà đều hướng về quê.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-L01" not in ids("Bạn cứ từ từ đọc báo cáo.", "grammar-checker-vi")
    assert "VI-GRA-L01" in ids("Nhóm sẽ sẽ gửi báo cáo.", "grammar-checker-vi")


def test_email_filename_and_abbreviation_keep_dot_spacing() -> None:
    text = "Gửi hotro@example.com hoặc xem README.md tại TP.HCM."
    assert "VI-GRA-P02" not in ids(text, "grammar-checker-vi")


def test_addressee_and_user_role_are_not_treated_as_inconsistent() -> None:
    text = (
        "Bạn có thể mời người dùng mới vào workspace. "
        "Người dùng sẽ nhận email. Bạn xác nhận danh sách."
    )
    assert "VI-STY-P01" not in ids(text, "style-guide-vi")


def test_unbalanced_quotes_are_flagged_without_inventing_a_close() -> None:
    findings = [
        issue
        for issue in lint_text('Báo cáo “quý 3 vẫn chưa đóng.', {"grammar-checker-vi"})
        if issue["pattern_id"] == "VI-GRA-P04"
    ]
    assert len(findings) == 1
    assert "VI-GRA-P04" not in ids(
        "Báo cáo “quý 3” vẫn chưa đóng.",
        "grammar-checker-vi",
    )


def test_markdown_links_quoted_urls_and_list_markers_are_not_unbalanced() -> None:
    assert "VI-GRA-P04" not in ids(
        "Xem [hướng dẫn](https://example.com/docs).",
        "grammar-checker-vi",
    )
    assert "VI-GRA-P04" not in ids(
        'Truy cập "https://example.com" để đọc thêm.',
        "grammar-checker-vi",
    )
    assert "VI-GRA-P04" not in ids(
        "Truy cập “https://example.com” để đọc thêm.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-P04" not in ids(
        "Xem https://example.com/a(b) để biết thêm.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-P04" not in ids(
        "1) Mở ứng dụng.\n2) Chọn báo cáo.",
        "grammar-checker-vi",
    )
    text = "Xem [hướng dẫn](https://example.com/docs)."
    masked = mask_protected(text)
    assert masked[text.index("(")] == "("
    assert masked[text.rindex(")")] == ")"


def test_ipv6_url_brackets_are_masked_together() -> None:
    text = "Kết nối http://[::1]:8000/ để thử."
    assert "VI-GRA-P04" not in ids(text, "grammar-checker-vi")
    masked = mask_protected(text)
    opening = text.index("[")
    closing = text.index("]")
    assert masked[opening] == " "
    assert masked[closing] == " "


def test_unicode_space_after_url_does_not_swallow_following_words() -> None:
    for space in ("\u00a0", "\u202f", " "):
        text = f"Xem https://example.com{space}sẽ sẽ chạy."
        assert "VI-GRA-L01" in ids(text, "grammar-checker-vi"), repr(space)


def test_unbalanced_delimiters_follow_scan_order() -> None:
    findings = [
        issue
        for issue in lint_text(
            "Vui lòng xem (bảng 1).\nPhụ lục (bảng 2 chưa đóng.",
            {"grammar-checker-vi"},
        )
        if issue["pattern_id"] == "VI-GRA-P04"
    ]
    assert len(findings) == 1
    assert findings[0]["line"] == 2
    assert "VI-GRA-P04" in ids(")quý 3(", "grammar-checker-vi")


def test_common_tech_acronyms_are_excluded() -> None:
    """Viết tắt tech phổ biến đã có trong exclude_phrases."""
    assert "VI-STY-T02" not in ids("Dùng APP để đặt hàng.", "style-guide-vi")
    assert "VI-STY-T02" not in ids("Tải APK từ trang chính thức.", "style-guide-vi")


def test_issue_json_has_taxonomy_fields(tmp_path: Path) -> None:
    path = tmp_path / "sample.md"
    path.write_text("Nhóm sẽ sẽ gửi báo cáo.", encoding="utf-8")
    result = lint_file(path)
    issue = next(item for item in result["issues"] if item["pattern_id"] == "VI-GRA-L01")
    assert {
        "pattern_id",
        "finding_type",
        "severity",
        "confidence",
        "scope",
        "line",
        "column",
        "excerpt",
        "message",
        "suggestion",
        "occurrences",
    } == issue.keys()
    assert issue["occurrences"]
    first = issue["occurrences"][0]
    assert (issue["line"], issue["column"], issue["excerpt"]) == (
        first["line"],
        first["column"],
        first["excerpt"],
    )


def test_summary_counts_finding_types(tmp_path: Path) -> None:
    path = tmp_path / "sample.md"
    path.write_text(
        "Nhóm sẽ sẽ gửi báo cáo. Mở khóa tiềm năng của dữ liệu. "
        "Bởi vì trời mưa cho nên tôi ở nhà.\nBởi vì đường ngập cho nên tôi không đi. "
        "Công cụ đóng vai trò chính trong việc kiểm tra. "
        "Nhóm đóng vai trò chính trong việc rà soát.",
        encoding="utf-8",
    )
    summary = lint_file(path)["summary"]
    assert summary["total"] >= 4
    assert all(summary[kind] >= 1 for kind in ("error", "warning", "preference", "heuristic"))


def test_text_output_labels_all_finding_types(tmp_path: Path, capsys) -> None:
    path = tmp_path / "sample.md"
    path.write_text(
        "Nhóm sẽ sẽ gửi báo cáo. Mở khóa tiềm năng của dữ liệu. "
        "Bởi vì trời mưa cho nên tôi ở nhà.\nBởi vì đường ngập cho nên tôi không đi. "
        "Công cụ đóng vai trò chính trong việc kiểm tra. "
        "Nhóm đóng vai trò chính trong việc rà soát.",
        encoding="utf-8",
    )
    assert main([str(path)]) == 1
    output = capsys.readouterr().out
    assert all(label in output for label in ("ERROR", "WARNING", "PREFERENCE", "HEURISTIC"))


def test_json_cli_output_is_valid(tmp_path: Path, capsys) -> None:
    path = tmp_path / "sample.md"
    path.write_text("Nhóm sẽ sẽ gửi báo cáo.", encoding="utf-8")
    assert main([str(path), "--format", "json"]) == 1
    payload = json.loads(capsys.readouterr().out)
    assert payload["summary"]["error"] == 1


def test_uniform_length_detects_monotone_paragraph_inside_longer_article() -> None:
    text = (
        "Mở bài rất ngắn.\n\n"
        "Nhóm nhận yêu cầu vào sáng nay. "
        "Nhóm kiểm tra dữ liệu vào buổi trưa. "
        "Nhóm gửi kết quả vào cuối ngày. "
        "Nhóm lưu biên bản sau cuộc họp. "
        "Nhóm đóng yêu cầu khi hoàn tất.\n\n"
        "Kết thúc gọn."
    )
    findings = [
        issue
        for issue in lint_text(text, {"humanizer-vi"})
        if issue["pattern_id"] == "VI-HUM-S04"
    ]
    assert len(findings) == 1
    assert findings[0]["line"] == 3


def test_redundant_connector_handles_general_subjects_without_breaking_advice() -> None:
    assert "VI-GRA-C06" in ids(
        "Vì vậy, nên hệ thống sẽ tự động khóa tài khoản.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-C06" in ids(
        "Vì vậy nên chúng tôi đã hoãn lịch phát hành.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-C06" in ids(
        "Vì vậy, nên tôi phải làm lại từ đầu.",
        "grammar-checker-vi",
    )
    assert "VI-GRA-C06" not in ids(
        "Vì vậy, nên dự phòng thêm máy chủ.",
        "grammar-checker-vi",
    )


def test_singular_self_pronoun_drift_ignores_reflexive_minh() -> None:
    mixed = "Tôi đã kiểm tra cấu hình. Sau đó mình gửi lại báo cáo cho tôi."
    assert "VI-STY-P01" in ids(mixed, "style-guide-vi")

    reflexive = "Tôi làm việc một mình và tự mình kiểm tra báo cáo của mình."
    assert "VI-STY-P01" not in ids(reflexive, "style-guide-vi")


def test_hidden_translationese_and_spoken_satire_patterns() -> None:
    single_calques = (
        "Báo cáo cho thấy rằng hệ thống phản hồi một cách nhanh chóng. "
        "Tùy chọn này cho phép người dùng xuất báo cáo sau khi được duyệt."
    )
    assert "VI-TRA-S06" not in ids(single_calques, "translationese-cleaner-vi")
    assert "VI-TRA-S07" not in ids(single_calques, "translationese-cleaner-vi")
    assert "VI-TRA-S08" not in ids(single_calques, "translationese-cleaner-vi")

    dense_adverbs = (
        "Công cụ xử lý chứng từ một cách nhanh chóng và đối chiếu số liệu "
        "một cách chính xác."
    )
    assert "VI-TRA-S06" in ids(dense_adverbs, "translationese-cleaner-vi")

    noun_phrase_methods = (
        "Đây là một cách nhanh chóng để lập bảng kê và cũng là một cách hiệu quả "
        "để lưu trữ hồ sơ."
    )
    assert "VI-TRA-S06" not in ids(noun_phrase_methods, "translationese-cleaner-vi")

    split_adverbs = (
        "Công cụ xử lý chứng từ một cách nhanh chóng.\n\n"
        "Đội đối chiếu xử lý bảng kê một cách chính xác."
    )
    assert "VI-TRA-S06" not in ids(split_adverbs, "translationese-cleaner-vi")

    dense_rang = (
        "Báo cáo cho thấy rằng tỷ lệ lỗi giảm mạnh và nhóm nhận thấy rằng "
        "thời gian xử lý cũng rút ngắn."
    )
    assert "VI-TRA-S07" in ids(dense_rang, "translationese-cleaner-vi")

    split_rang = (
        "Báo cáo quý 3 cho thấy rằng tỷ lệ lỗi giảm mạnh.\n\n"
        "Nhóm vận hành nhận thấy rằng thời gian phản hồi cũng rút ngắn."
    )
    assert "VI-TRA-S07" not in ids(split_rang, "translationese-cleaner-vi")

    allow_pair = (
        "Tính năng này cho phép người dùng xuất tệp CSV. "
        "Giao diện mới cho phép bạn lọc đơn theo ngày giao."
    )
    assert "VI-TRA-S08" in ids(allow_pair, "translationese-cleaner-vi")

    human_grant_pair = (
        "Quản trị viên cho phép người dùng xuất tệp đối soát. "
        "Trưởng nhóm cho phép bạn xem bảng tổng hợp."
    )
    assert "VI-TRA-S08" not in ids(human_grant_pair, "translationese-cleaner-vi")

    video_meta = (
        "Trong video ngày hôm nay, chúng ta sẽ cùng khám phá lý do pin "
        "điện thoại tụt nhanh vào mùa lạnh."
    )
    episode_meta = (
        "Ở tập này, mình sẽ hướng dẫn cách dọn file cấu hình bị trùng."
    )
    series_episode = (
        "Trong tập 3 của loạt bài về bộ nhớ đệm, chúng ta đối chiếu ba cấu hình lưu nhật ký."
    )
    assert "VI-HUM-D04" in ids(video_meta, "humanizer-vi")
    assert "VI-HUM-D04" in ids(episode_meta, "humanizer-vi")
    assert "VI-HUM-D04" not in ids("Pin tụt nhanh vào mùa lạnh vì sao?", "humanizer-vi")
    assert "VI-HUM-D04" not in ids(series_episode, "humanizer-vi")

    joke_explainer = (
        "Họp 3 tiếng để đổi cỡ chữ từ 14 lên 16. "
        "Điều này quả thực là một tình huống dở khóc dở cười."
    )
    satire_contrast_cliche = (
        "Lễ tiết kiệm giấy phát 300 thư mời in màu; điều này tạo nên sự tương phản hài hước."
    )
    literary_criticism = (
        "Vũ Trọng Phụng đặt khẩu hiệu cải cách cạnh sinh hoạt thường nhật "
        "để làm nổi rõ sắc thái mỉa mai."
    )
    assert "VI-HUM-D05" in ids(joke_explainer, "humanizer-vi")
    assert "VI-HUM-D05" in ids(satire_contrast_cliche, "humanizer-vi")
    assert "VI-HUM-D05" not in ids("Họp 3 tiếng để đổi cỡ chữ từ 14 lên 16.", "humanizer-vi")
    assert "VI-HUM-D05" not in ids(literary_criticism, "humanizer-vi")


def test_v08_naturalness_patterns_and_boundary_controls() -> None:
    abstract_noun = (
        "Bản vá lần này mang lại một sự cải thiện đáng kể về thời gian khởi động."
    )
    literal_incident = (
        "Lúc 14:00 thứ Ba, một sự cố mất điện khiến hai máy chủ khởi động lại."
    )
    assert "VI-TRA-S09" in ids(abstract_noun, "translationese-cleaner-vi")
    assert "VI-TRA-S09" not in ids(literal_incident, "translationese-cleaner-vi")

    nested_cua = (
        "Việc tối ưu truy vấn của mô-đun của hệ thống kế toán giúp giảm tải máy chủ."
    )
    independent_cua = (
        "Kết quả doanh thu của tháng 3 cao hơn 12% so với dự kiến của năm ngoái."
    )
    assert "VI-TRA-S10" in ids(nested_cua, "translationese-cleaner-vi")
    assert "VI-TRA-S10" not in ids(independent_cua, "translationese-cleaner-vi")

    fancy_copula = (
        "Quán cà phê nhỏ này tự hào sở hữu thực đơn gồm 12 món rang xay tại chỗ."
    )
    neutral_role = (
        "Thiết kế này được xem như phương án dự phòng khi mất kết nối mạng."
    )
    assert "VI-HUM-L04" in ids(fancy_copula, "humanizer-vi")
    assert "VI-HUM-L04" not in ids(neutral_role, "humanizer-vi")

    dense_participle = (
        "Nhóm rút gọn quy trình duyệt đơn từ năm xuống hai bước, góp phần nâng cao "
        "năng lực cạnh tranh. Bản cập nhật thêm phím tắt, phản ánh bước chuyển mình."
    )
    single_measured = (
        "Nhóm hoàn thiện bộ lọc tìm kiếm trong quý 2, qua đó rút ngắn thời gian tra cứu."
    )
    split_participle = (
        "Nhóm rút gọn quy trình duyệt đơn, góp phần giảm thời gian chờ.\n\n"
        "Bản cập nhật thêm phím tắt, phản ánh phản hồi của đội hỗ trợ."
    )
    assert "VI-HUM-S05" in ids(dense_participle, "humanizer-vi")
    assert "VI-HUM-S05" not in ids(single_measured, "humanizer-vi")
    assert "VI-HUM-S05" not in ids(split_participle, "humanizer-vi")

    stacked_hedge = (
        "Không thể phủ nhận một thực tế rằng chi phí máy chủ tăng 15% trong quý qua."
    )
    grounded_scope = (
        "Số liệu tháng 11 mới phản ánh nhóm thử nghiệm nội bộ gồm 18 người."
    )
    assert "VI-HUM-D06" in ids(stacked_hedge, "humanizer-vi")
    assert "VI-HUM-D06" not in ids(grounded_scope, "humanizer-vi")

    protected = """```text
Bản vá mang lại một sự cải thiện đáng kể của mô-đun của hệ thống.
Quán tự hào sở hữu thực đơn mới, góp phần tăng doanh thu, phản ánh xu hướng.
Không thể phủ nhận một thực tế rằng chi phí tăng.
```
Xem `tự hào sở hữu` tại https://example.com/nha_cua_toi.
"""
    new_ids = {"VI-TRA-S09", "VI-TRA-S10", "VI-HUM-L04", "VI-HUM-S05", "VI-HUM-D06"}
    assert new_ids.isdisjoint(ids(protected))


def test_commentary_essay_review_patterns_and_boundary_controls() -> None:
    slogan_close = (
        "Thủ tục còn bốn bước. Hãy cùng nhau chung tay xây dựng tương lai số."
    )
    mechanism_close = (
        "Nếu bỏ bớt hai bước xác nhận giấy, thời gian chờ rút xuống còn ba tuần."
    )
    assert "VI-HUM-D07" in ids(slogan_close, "humanizer-vi")
    assert "VI-HUM-D07" not in ids(mechanism_close, "humanizer-vi")

    pr_review = "Bàn phím gõ êm và giữ pin 10 ngày, thật sự xứng đáng từng đồng."
    candid_review = (
        "Pin trụ gần ba tuần khi đọc mỗi tối, bù lại vỏ lưng nhựa bám mồ hôi tay."
    )
    assert "VI-HUM-L05" in ids(pr_review, "humanizer-vi")
    assert "VI-HUM-L05" not in ids(candid_review, "humanizer-vi")

    protected = """```text
Hãy cùng nhau chung tay vì sản phẩm xứng đáng từng đồng.
```
Xem `xứng đáng từng đồng` tại https://example.com/chung_tay.
"""
    assert {"VI-HUM-D07", "VI-HUM-L05"}.isdisjoint(ids(protected))


def test_support_social_and_regional_preservation_controls() -> None:
    cskh_cliche = (
        "Chúng tôi vô cùng thấu hiểu sự bất tiện bạn gặp phải. "
        "Sự hài lòng của quý khách luôn là ưu tiên hàng đầu của chúng tôi."
    )
    direct_support = (
        "Em đã kiểm tra đơn hàng và bên vận chuyển hẹn giao lại trước 17:00 hôm nay."
    )
    assert "VI-HUM-D08" in ids(cskh_cliche, "humanizer-vi")
    assert "VI-HUM-D08" not in ids(direct_support, "humanizer-vi")

    protected = """```text
Chúng tôi vô cùng thấu hiểu sự bất tiện này.
```
Xem `ưu tiên hàng đầu` tại https://example.com/cskh_khuon_mau.
"""
    assert "VI-HUM-D08" not in ids(protected)

    southern = (
        "Sáng nay chạy qua tới nơi mới nhớ quên mang thẻ, đợi bảo vệ xác nhận hơn 20 phút lận. "
        "Tới sớm chút nghen mọi người, trưa nắng gắt vậy đó."
    )
    central = (
        "Chiều ni trời chuyển gió sớm, quán đầu ngõ nghỉ bán rồi rứa. "
        "Mai qua lấy đồ chi nhắn trước kẻo mất công đi xa mô."
    )
    northern = (
        "Tài liệu họp chiều nay tôi đẩy lên thư mục chung rồi đấy, bạn rà giúp phần ngân sách nhé. "
        "Mục này cần chốt trước 16:00 cơ mà."
    )
    for regional_sample in (southern, central, northern):
        assert lint_text(regional_sample, {"humanizer-vi"}) == []


def test_false_positive_audit_masking_and_punctuation_boundaries() -> None:
    clean_inline_code_and_files = (
        "Dùng `python app.py`.\n"
        "Gói `vietnamese-writing-skills`; chọn tệp .csv hoặc xem .github/CODE_OF_CONDUCT.md.\n"
        "Đặt hàng tại example.com/coc hoặc github.com/org/repo."
    )
    assert "VI-GRA-P01" not in ids(clean_inline_code_and_files, "grammar-checker-vi")
    assert "VI-GRA-P02" not in ids(clean_inline_code_and_files, "grammar-checker-vi")

    real_space_before_punct = lint_text(
        "Dùng `python app.py` . Hôm nay trời đẹp .",
        {"grammar-checker-vi"},
    )
    space_issues = [
        issue for issue in real_space_before_punct if issue["pattern_id"] == "VI-GRA-P01"
    ]
    assert len(space_issues) == 2
    assert space_issues[0]["occurrences"][0]["matched_text"] == " ."

    assert "VI-GRA-P02" in ids("Hôm nay trời đẹp.Tôi đi làm.", "grammar-checker-vi")


def test_false_positive_audit_links_headings_acronyms_and_pronouns() -> None:
    links_line = "Xem [a](../skills/a.md), [b](../skills/b.md) và [c](../skills/c.md)."
    assert "VI-HUM-S01" not in ids(links_line, "humanizer-vi")

    heading_with_code = (
        "## Cấu trúc\n\n"
        "```text\n"
        "a/\n"
        "b/\n"
        "```\n\n"
        "## Tiếp theo\n\n"
        "Đoạn văn đủ dài để giải thích chi tiết phần cấu trúc ở trên cho người mới đọc."
    )
    assert "VI-STY-F01" not in ids(heading_with_code, "style-guide-vi")

    sparse_headings = "## Tốc độ\n\nTrang tải nhanh.\n\n## Bảo mật\n\nDữ liệu được mã hóa."
    assert "VI-STY-F01" in ids(sparse_headings, "style-guide-vi")

    camel_and_universal = (
        "Dùng ChatGPT, PyYAML, FastAPI và gửi mã OTP qua CSKH theo giấy phép MIT từ gói ZIP."
    )
    assert "VI-STY-T02" not in ids(camel_and_universal, "style-guide-vi")
    assert "VI-STY-T02" in ids("Nhóm rà lại SLA và RTO trước khi ký.", "style-guide-vi")

    idiomatic_minh = (
        "Tôi nhớ mình từng đi qua đây. Tự bảo mình bình tĩnh, tôi thấy lòng mình nhẹ hơn; "
        "nếu có vướng mắc, bên mình sẽ kiểm tra giúp."
    )
    assert "VI-STY-P01" not in ids(idiomatic_minh, "style-guide-vi")

    inclusive_we = (
        "Hôm nay tôi trình bày cách lưu bản nháp. "
        "Tôi sẽ mở phần xem trước trước khi xuất tệp. "
        "Chúng ta chưa thử tình huống mất mạng ở đây."
    )
    assert "VI-STY-P01" not in ids(inclusive_we, "style-guide-vi")

    assert "VI-STY-P01" in ids(
        "Tôi đã kiểm tra. Sau đó chúng tôi gửi lại. Tôi xác nhận thêm.",
        "style-guide-vi",
    )
    assert "VI-STY-P01" in ids(
        "Chúng tôi hỗ trợ cài đặt. Chúng ta cần xác nhận từ chúng tôi.",
        "style-guide-vi",
    )


def test_vietnamese_ai_slop_wave_c_patterns_and_restraint_controls() -> None:
    rhetorical_cta = (
        "Bạn đã bao giờ tự hỏi vì sao dự án chậm tiến độ? "
        "Quý II nhóm cắt ba cuộc họp. Hãy chia sẻ suy nghĩ của bạn ở phần bình luận bên dưới!"
    )
    assert "VI-HUM-D09" in ids(rhetorical_cta, "humanizer-vi")
    assert "VI-HUM-D09" not in ids(
        "Bạn nào chạy PostgreSQL 16 trên Ubuntu 24.04 từng gặp lỗi này chưa?",
        "humanizer-vi",
    )

    self_help_slop = (
        "Giữa một thế giới vội vã, tôi bước vào hành trình tìm kiếm bản ngã "
        "và vỗ về đứa trẻ bên trong."
    )
    assert "VI-HUM-L06" in ids(self_help_slop, "humanizer-vi")
    assert "VI-HUM-L06" not in ids(
        "Hành trình tàu hỏa từ Huế vào Đà Nẵng kéo dài gần ba tiếng qua đèo Hải Vân.",
        "humanizer-vi",
    )

    contrast_stack = (
        "Viết tài liệu tốt không phải là viết cho dài, mà là giúp người mới làm theo được ngay. "
        "Tưởng chừng như việc rà từng bước chỉ tốn công, nhưng thực chất đó là cách giảm vé hỗ trợ."
    )
    assert "VI-HUM-S06" in ids(contrast_stack, "humanizer-vi")
    assert "VI-HUM-S06" not in ids(
        "Vấn đề không nằm ở thiếu thiết bị, mà ở lịch bảo trì bị bỏ trống suốt hai quý.",
        "humanizer-vi",
    )

    broetry = (
        "Sáng nay nhóm đã chốt xong bản phát hành.\n\n"
        "Cả tuần qua mọi người xử lý mười bốn lỗi.\n\n"
        "Khâu kiểm thử hoàn tất lúc năm giờ chiều.\n\n"
        "Hệ thống chạy ổn định không cần hoàn tác."
    )
    assert "VI-HUM-S07" in ids(broetry, "humanizer-vi")

    dialogue = (
        "Khách: Đơn #4821 giao chưa bạn?\n\n"
        "CSKH: Đơn đã tới kho quận 7 lúc 14:20.\n\n"
        "Khách: Khoảng mấy giờ nhận được?\n\n"
        "CSKH: Trong khung 16:00–17:30 hôm nay."
    )
    assert "VI-HUM-S07" not in ids(dialogue, "humanizer-vi")

    emoji_spam = "## ✨ Điểm mới\n\n🚀 Giảm thời gian tải.\n💡 Xuất CSV nhanh.\n📌 Giữ cấu hình."
    assert "VI-STY-F03" in ids(emoji_spam, "style-guide-vi")
    assert "VI-STY-F03" not in ids("- Giảm thời gian tải.\n- Xuất CSV nhanh.", "style-guide-vi")

    em_dash_spam = (
        "Bản cập nhật mới — phát hành thứ Hai — rút ngắn thời gian xuất tệp — "
        "vốn chậm lâu nay — xuống còn 12 giây."
    )
    assert "VI-STY-F04" in ids(em_dash_spam, "style-guide-vi")

    em_dash_bullets = (
        "Quầy mở từ 09:00–11:30 thứ Bảy — sớm hơn nửa tiếng.\n\n"
        "- `humanizer-vi` — viết tự nhiên hơn\n"
        "- `grammar-checker-vi` — soát lỗi tiếng Việt\n"
        "- `style-guide-vi` — giữ nhất quán\n"
        "- `translationese-cleaner-vi` — sửa câu dịch"
    )
    assert "VI-STY-F04" not in ids(em_dash_bullets, "style-guide-vi")

    protected = (
        "```text\n"
        "Bạn đã bao giờ tự hỏi?\n"
        "🚀 Giữ nguyên — trong code — rất nhiều — dấu gạch.\n"
        "```\n"
        "Xem `hành trình tìm kiếm bản ngã` và `vỗ về đứa trẻ bên trong` tại https://example.com."
    )
    wave_c = {
        "VI-HUM-D09",
        "VI-HUM-L06",
        "VI-HUM-S06",
        "VI-HUM-S07",
        "VI-STY-F03",
        "VI-STY-F04",
    }
    assert wave_c.isdisjoint(ids(protected))
