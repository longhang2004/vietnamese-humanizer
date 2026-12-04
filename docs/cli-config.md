# Cấu hình style guide và glossary cho CLI

`viet-writing-lint` hỗ trợ file cấu hình dự án `.viet-writing.yml` (hoặc `.viet-writing.yaml`) để cố định thuật ngữ, tên riêng, viết tắt hợp lệ, quy ước xưng hô hoặc tắt bớt rule không phù hợp với từng repository.

## Tự động tìm file cấu hình và cờ CLI

Khi chạy từ dòng lệnh:

```bash
viet-writing-lint docs/ --recursive
viet-writing-lint docs/guide.md --config path/to/.viet-writing.yml
viet-writing-lint docs/guide.md --no-config
```

- **Mặc định (không truyền `--config` / `--no-config`):** CLI tìm ngược từ thư mục chứa tệp đầu vào lên tới thư mục gốc có `.git`, ưu tiên `.viet-writing.yml` trước `.viet-writing.yaml`.
- **`--config PATH`:** đọc đúng file cấu hình chỉ định; thoát mã `2` nếu file thiếu hoặc sai định dạng.
- **`--no-config`:** bỏ qua file cấu hình tự động phát hiện và dùng bộ rule chuẩn mặc định.

## Mẫu `.viet-writing.yml`

```yaml
schema_version: "1.0"

# Giới hạn nhóm skill mặc định (cờ --skill trên CLI vẫn ghi đè lựa chọn này)
skills:
  - humanizer-vi
  - translationese-cleaner-vi
  - grammar-checker-vi
  - style-guide-vi

# Tắt các pattern không phù hợp văn phong dự án
disabled_patterns:
  - VI-HUM-S04

# Viết tắt đã được độc giả nội bộ biết rõ, không cần báo ở VI-STY-T02
allowed_acronyms:
  - SDK
  - OIDC
  - SSO

# Tên sản phẩm, tính năng hoặc thuật ngữ viết hoa hợp lệ cần giữ nguyên
protected_terms:
  - Vietnamese Writing Skills
  - Gói Chuyên Nghiệp

# Glossary kiểm tra thuật ngữ nên dùng / nên tránh (phát hiện VI-CFG-G01)
glossary:
  - preferred: người dùng
    avoid:
      - user
      - end-user
    note: Dùng tiếng Việt thống nhất trong tài liệu hướng dẫn.
  - preferred: API
    avoid:
      - api
    case_sensitive: true

# Quy ước đại từ xưng hô của dự án (phát hiện VI-CFG-P01)
pronouns:
  preferred:
    - bạn
    - chúng tôi
  avoid:
    - quý khách
    - mình
```

## Ý nghĩa các trường

- `schema_version`: tùy chọn; nếu khai báo phải là `"1.0"`.
- `skills`: danh sách skill mặc định (`humanizer-vi`, `translationese-cleaner-vi`, `grammar-checker-vi`, `style-guide-vi`). Cờ `--skill` trên CLI luôn được ưu tiên nếu có truyền vào.
- `disabled_patterns`: danh sách pattern ID (`VI-HUM-*`, `VI-TRA-*`, `VI-GRA-*`, `VI-STY-*`) bị loại khỏi kết quả đầu ra.
- `allowed_acronyms`: danh sách từ viết tắt toàn chữ hoa được bỏ qua khi kiểm `VI-STY-T02`.
- `protected_terms`: danh sách cụm từ dự án được che khỏi các bộ kiểm tra bề mặt (giống cơ chế che code/URL), vẫn giữ nguyên vị trí dòng/cột cho các lỗi phía sau.
- `glossary`: danh sách `{ preferred, avoid, note?, case_sensitive? }`. Khi `style-guide-vi` được bật (hoặc chạy mặc định toàn bộ skill), CLI phát hiện các cụm trong `avoid` ở ranh giới từ đầy đủ với mã `VI-CFG-G01`.
- `pronouns`: `{ preferred, avoid }`. Khi `style-guide-vi` được bật, CLI báo `VI-CFG-P01` nếu gặp đại từ nằm trong `avoid` (vẫn bỏ qua chữ `"mình"` phản thân như `"tự mình"`, `"chúng mình"`).

> Lưu ý: cấu hình `.viet-writing.yml` áp dụng cho CLI `viet-writing-lint` (và `scripts/lint_vietnamese.py`); API web vẫn chạy bộ quy tắc chuẩn mặc định.
