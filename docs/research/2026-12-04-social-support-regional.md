# Khảo sát nguồn viết thực tế (Đợt B): Mạng xã hội đời thường, hội thoại CSKH ngắn và bảo toàn phương ngữ vùng miền

Ngày ghi nhận: 04-12-2026. Đợt khảo sát thứ hai bổ sung hướng dẫn thực dụng cho ba tình huống xuất hiện dày đặc ở người dùng hằng ngày nhưng dễ bị AI biên tập sai giọng: (1) bài đăng mạng xã hội đời thường ngắn gọn, (2) lượt đáp chăm sóc khách hàng (CSKH) ngắn theo ngữ cảnh hội thoại, và (3) giữ nguyên tiểu từ tình thái cùng khẩu ngữ ba miền Bắc – Trung – Nam.

Tài liệu tổng hợp phân tích ngữ dụng học bằng lời riêng; không sao chép bài đăng mạng xã hội hay đoạn hội thoại thật từ nguồn ngoài. Các tình huống đối chiếu và ca kiểm thử trong `benchmarks/cases/social-support-regional.jsonl` do agent tự viết (`agent-reviewed`), chưa qua đợt chấm độc lập bởi người bản ngữ.

---

## 1. Mạng xã hội đời thường ngắn gọn

- **Nguồn tham chiếu:** tổng hợp phản hồi cộng đồng về văn phong AI trên mạng xã hội Việt và hướng dẫn viết social theo mục đích (đã ghi tại [nguồn đọc về văn phong](../sources.md)).
- **Đặc trưng hành văn quan sát được:**
  - **Mở thẳng vào một quan sát, tình huống hoặc câu hỏi thật:** người viết thật thường ghi ngay việc vừa xảy ra (*"Sáng nay quên mang thẻ xe..."*) thay vì dẫn dắt hào hứng giả tạo (*"Mình vô cùng hào hứng chia sẻ..."*).
  - **Giữ nhịp ngắt tự nhiên và quyền kết thúc gọn:** bài đời thường có thể kết ở đúng chi tiết hoặc câu hỏi đang băn khoăn; không tự chèn câu kêu gọi tương tác (*"Còn bạn thì sao, hãy bình luận bên dưới nhé!"*) hoặc rút bài học sống.

---

## 2. Hội thoại chăm sóc khách hàng (CSKH) ngắn

- **Đặc trưng thực tế:** trên chat, fanpage hoặc email hỗ trợ ngắn, người nhận cần **xác nhận đúng lượt vừa hỏi + trạng thái hiện tại + bước tiếp theo và mốc thời gian có thật**.
- **Lỗi AI hay mắc phải:** chêm chuỗi câu đồng cảm công thức lặp lại (*"Chúng tôi vô cùng thấu hiểu sự bất tiện..."*, *"Sự hài lòng của quý khách luôn là ưu tiên hàng đầu của chúng tôi"* — `VI-HUM-D08`), lặp nguyên văn toàn bộ tin nhắn khách, hoặc tự ý xin lỗi nhận lỗi/hứa hoàn tiền khi chưa có thẩm quyền trong dữ liệu đầu vào.
- **Nguyên tắc biên tập:** giữ một lời ghi nhận ngắn đúng mức, đặt thông tin kiểm tra hoặc thao tác tiếp theo ngay ở câu đầu/hai, và chuyển sang `needs_author_decision` nếu thiếu mốc xử lý hoặc quyền cam kết hoàn/đổi.

---

## 3. Ngữ dụng học vùng miền Bắc – Trung – Nam

- **Cơ sở tham khảo:** nghiên cứu ngữ dụng học tiếng Việt về nhóm tiểu từ tình thái cuối câu và phương ngữ địa lý (*nhé, nha, nghen/nhen, lận, rứa, mô, chi, vậy đó, đấy, cơ mà*).
- **Chức năng ngữ dụng cần bảo toàn:**
  - **Miền Bắc & toàn dân (`nhé`, `đấy`, `nhỉ`, `cơ mà`):** `nhé` mềm hóa đề nghị trong giao tiếp ngang hàng hoặc thân mật; `đấy` / `cơ mà` tạo điểm nhấn đối thoại gần gũi.
  - **Miền Trung / Bắc Trung Bộ (`rứa`, `mô`, `chi`, `hỉ`):** đánh dấu sự xác nhận, câu hỏi thân tình hoặc cảm thán mộc mạc trong giao tiếp đời thường và tản văn địa phương.
  - **Miền Nam (`nha`, `nghen/nhen`, `lận`, `vậy đó`, `hen`, `hổng`):** `nghen` nhấn sự dặn dò/cam kết tình cảm; `lận` mang sắc thái chủ quan nhấn lượng vượt dự kiến (*"đợi hai tiếng lận"*); đổi `nghen` hay `lận` thành `"nhé"` / `"đấy"` hoặc xóa đi sẽ làm mất hoàn toàn sắc thái bản địa của người viết.
- **Ranh giới xử lý:** mặc định bảo toàn nguyên văn (`no_change`) trong blog, mạng xã hội, hội thoại và văn nói có chủ đích; chỉ góp ý khi bài viết hành chính/kỹ thuật trang trọng vô tình trộn hai phương ngữ không đồng nhất.

---

Phần vận dụng nằm tại [bài đăng mạng xã hội](../../skills/humanizer-vi/references/social-writing.md), [hội thoại và kịch bản nói](../../skills/humanizer-vi/references/conversational.md) và [register tiếng Việt](../../skills/humanizer-vi/references/registers.md); pattern `VI-HUM-D08` nằm trong `patterns/humanizer.yml` và 10 ca kiểm thử nằm trong `benchmarks/cases/social-support-regional.jsonl`.
