# Gói chấm mù dành cho người đọc bản ngữ — Đợt A & Đợt B

Thư mục này chứa hai gói đầu vào đã tách bỏ toàn bộ nhãn đáp án (`expected_output_mode`, `must_preserve`, `must_not_add`, `blockers`, `evaluation_notes`), được tạo trực tiếp từ [commentary-essay-review.jsonl](../../../benchmarks/cases/commentary-essay-review.jsonl) (`BENCH-HUM-133..142`) và [social-support-regional.jsonl](../../../benchmarks/cases/social-support-regional.jsonl) (`BENCH-HUM-143..152`):

- [wave-a-commentary-essay-review-packet.jsonl](wave-a-commentary-essay-review-packet.jsonl): 10 ca chính luận / tản văn / review (Đợt A).
- [wave-b-social-support-regional-packet.jsonl](wave-b-social-support-regional-packet.jsonl): 10 ca mạng xã hội đời thường / hội thoại CSKH / bảo toàn sắc thái Bắc – Trung – Nam (Đợt B).

## Quy trình mời 2–5 người đọc chấm độc lập

1. Chạy các system cần đối chiếu (chẳng hạn `baseline-no-skills` vs. `with-wave-ab-skills`) bằng `text`, `context` và `style` trong gói `.jsonl`; cố định commit, phiên bản model và xáo trộn thứ tự A/B trước khi gửi người đọc.
2. Thực hiện chấm theo [benchmarks/profile-review.md](../../../benchmarks/profile-review.md) và [benchmarks/rubric.md](../../../benchmarks/rubric.md), lưu kết quả đúng schema [review-result.schema.json](../../../benchmarks/review-result.schema.json).
3. Kiểm tra blocker trước (mắc blocker thì fail toàn ca), giữ nguyên bất đồng hoặc đánh dấu hòa khi cả hai bản đều hợp lý.
4. Tổng hợp kết quả bằng CLI:

```bash
viet-writing-benchmark --results path/to/native-reviews.jsonl --output benchmarks/results/wave-ab-summary.json
```
