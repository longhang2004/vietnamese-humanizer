# Khảo sát nguồn viết thực tế (Đợt C): Dấu hiệu AI slop trên diễn đàn, blog và mạng xã hội Việt Nam

Ngày ghi nhận: 06-12-2026. Đợt khảo sát này tổng hợp các dấu hiệu "văn AI / AI slop" được cộng đồng người viết và kiểm duyệt nội dung tiếng Việt thảo luận trên các diễn đàn, blog chuyên môn và mạng xã hội giai đoạn 2025–2026 (VOZ, Spiderum, Viblo, Brands Vietnam, Threads, Facebook và LinkedIn Việt Nam).

Dự án chỉ rút ra quy tắc biên tập, tín hiệu bề mặt và điều kiện ngoại lệ bằng lời riêng; tuyệt đối không sao chép nguyên văn bài đăng từ cộng đồng. Mọi ví dụ đối chiếu và ca benchmark kèm theo đều là dữ liệu tổng hợp giả định do agent soạn (`agent-reviewed`), chưa có đợt chấm độc lập bởi người bản ngữ.

---

## 1. Các dấu hiệu phổ biến đã được phủ trước Đợt C (57 pattern hiện có)

- **Mở bài vĩ mô / thông báo nội dung:** *"Trong bối cảnh [X] đang phát triển không ngừng..."* (`VI-HUM-L02`), *"Trong bài viết này, chúng ta sẽ cùng tìm hiểu..."* (`VI-HUM-D01`, `VI-HUM-D04`).
- **Chuỗi liên từ sách giáo khoa & đuôi bình giải rỗng:** *"Hơn nữa / Bên cạnh đó / Ngoài ra"*, *"đồng thời / qua đó / từ đó"* (`VI-HUM-S03`), mệnh đề đuôi `, qua đó góp phần…` (`VI-HUM-S05`).
- **Kết bài xã giao / hô khẩu hiệu đạo lý:** *"Tóm lại… / Hy vọng bài viết…"*, *"Hãy cùng nhau chung tay…"* (`VI-HUM-D02`, `VI-HUM-D07`).
- **Dịch sát cấu trúc Anh-Việt & né động từ đơn giản:** *đóng vai trò quan trọng*, *một sự + danh từ*, *tự hào sở hữu*, *rào đón xếp lớp*, *bullet in đậm lặp nhãn* (`VI-HUM-L01`, `VI-HUM-L04`, `VI-HUM-D06`, `VI-TRA-S06..S10`, `VI-STY-F02`).

---

## 2. Sáu nhóm dấu hiệu AI slop mới bổ sung ở Đợt C (Wave C)

1. **Mở bài tự hỏi & lời kêu gọi bình luận công thức (`VI-HUM-D09`):**
   - *Biểu hiện:* mở đầu bằng câu hỏi tu từ sáo (*"Bạn đã bao giờ tự hỏi..."*, *"Liệu chúng ta có đang bỏ lỡ..."*) và kết bài kéo tương tác mẫu (*"Hãy chia sẻ suy nghĩ của bạn ở phần bình luận"*, *"Còn bạn thì sao? Bạn nghĩ sao về điều này?"*).
   - *Cách né:* đi thẳng vào tình huống, câu hỏi chuyên môn cụ thể hoặc dừng ở góc nhìn thật của tác giả; giữ nguyên câu hỏi cộng đồng có bối cảnh rõ (`no_change`).
2. **Từ ngữ truyền cảm hứng / "chữa lành" sáo rỗng (`VI-HUM-L06`):**
   - *Biểu hiện:* lặp cụm self-help trôi nổi kiểu *"hành trình chinh phục / tìm kiếm bản ngã / chữa lành"*, *"giữa một thế giới vội vã"*, *"vỗ về đứa trẻ bên trong"*, *"ôm lấy những tổn thương"*, *"tái định nghĩa chính mình"*, *"lan tỏa năng lượng tích cực"*.
   - *Cách né:* giữ chi tiết sinh hoạt, địa điểm, hành động có thật; không xóa chữ `"hành trình"` khi dùng đúng nghĩa di chuyển hoặc tiến trình cụ thể.
3. **Lặp khuôn đối lập dựng sẵn `"không phải... mà là..."` (`VI-HUM-S06`):**
   - *Biểu hiện:* chồng nhiều lần cấu trúc *"không phải là X, mà là Y"*, *"tưởng chừng như X, nhưng thực chất..."*, *"vấn đề không nằm ở X, mà ở Y"* trong cùng văn bản để tạo cảm giác sâu sắc giả tạo.
   - *Cách né:* chỉ giữ một phép đối chiếu khi nó thực sự phân biệt hai cơ chế thật; câu đối lập rời rạc giữ thẳng mệnh đề chính.
4. **Ngắt mỗi câu ngắn thành một đoạn riêng kiểu LinkedIn broetry (`VI-HUM-S07`):**
   - *Biểu hiện:* kéo dài từ 4 đoạn đơn câu ngắn liên tiếp trở lên (mỗi câu một dòng, cách nhau bằng một dòng trống) để tạo nhịp truyền cảm hứng giả tạo.
   - *Cách né:* gộp các câu cùng mạch ý thành đoạn tự nhiên; tuyệt đối không áp cho hội thoại theo lượt (`Khách: ...`, `– ...`), danh sách gạch đầu dòng hoặc kịch bản nói có dụng ý ngắt lượt.
5. **Lạm dụng emoji trang trí đầu dòng (`VI-STY-F03`):**
   - *Biểu hiện:* gắn lặp đi lặp lại các emoji trang trí (🚀, 💡, 📌, 🔍, ✨, 🎯, 🔥, ✅…) vào đầu nhiều tiêu đề hoặc gạch đầu dòng trong bài chia sẻ, tài liệu công việc hay blog kỹ thuật.
   - *Cách né:* bỏ emoji trang trí khi không phục vụ phân loại trạng thái thực chất; giữ emoji nếu người viết chủ động dùng làm ký hiệu trạng thái trong checklist/bảng tin đã quy ước.
6. **Lạm dụng dấu gạch ngang dài `—` trong cùng đoạn văn (`VI-STY-F04`):**
   - *Biểu hiện:* chèn dày đặc dấu gạch ngang dài `—` (em-dash) để ngắt mệnh đề chêm trong cùng một đoạn văn xuôi (3 lần trở lên trong một đoạn).
   - *Cách né:* thay phần chêm thừa bằng dấu phẩy, ngoặc đơn hoặc tách câu; bỏ qua danh sách gạch đầu dòng, khoảng số (`09:00–11:30`) và đoạn chỉ dùng 1–2 dấu `—` có chủ đích.

---

## 3. Bổ sung hướng dẫn chống "văn phong ba phải / hòa bình thế giới"

Cộng đồng *VOZ* và *Spiderum* thường gọi văn AI là *"văn hòa bình thế giới"*: cố cân bằng hai mặt ưu/nhược điểm đều tăm tắp rồi kết bằng lời khuyên hòa giải vô hại, làm mờ lập trường sẵn có của người viết. Hướng dẫn biên tập nhắc rõ: không gọt phẳng quan điểm, độ sắc hoặc phản biện đã có căn cứ trong bài viết gốc thành văn trung lập vô hồn.

---

Phần hướng dẫn vận dụng nằm trong [sửa lối viết theo khuôn](../../skills/humanizer-vi/references/formulaic-prose.md) và [bài đăng mạng xã hội](../../skills/humanizer-vi/references/social-writing.md); 6 pattern mới (`VI-HUM-D09`, `VI-HUM-L06`, `VI-HUM-S06`, `VI-HUM-S07`, `VI-STY-F03`, `VI-STY-F04`) nằm trong `patterns/humanizer.yml` và `patterns/style.yml`; 12 ca kiểm thử đối chiếu (`BENCH-HUM-153..164`) nằm trong `benchmarks/cases/vietnamese-ai-slop.jsonl`.
