# Khảo sát nguồn viết thực tế (Đợt A): Báo chí phân tích, tản văn/blog cá nhân và review

Ngày ghi nhận: 04-12-2026. Đợt khảo sát này đọc và tổng hợp kỹ thuật hành văn từ các nguồn tiếng Việt có tác giả và đơn vị biên tập công bố nhằm mở rộng hướng dẫn cho ba nhóm bài còn mỏng ở [danh mục văn phong](../style-catalog.md): (1) báo chí phân tích / góc nhìn / chính luận, (2) blog cá nhân / tản văn / tự sự dài, và (3) review / phê bình sản phẩm, sách, phim.

Dự án chỉ rút ra quy tắc tổ chức ý, nhịp câu và ranh giới bảo toàn bằng lời riêng; tuyệt đối không sao chép văn bản gốc vào corpus. Mọi ví dụ đối chiếu và ca benchmark kèm theo đều là dữ liệu tổng hợp giả định do agent soạn (`agent-reviewed`), chưa có đợt chấm độc lập bởi người bản ngữ.

---

## 1. Báo chí phân tích, góc nhìn và chính luận

- **Nguồn tham chiếu đã đọc:** chuyên mục *Góc nhìn* (*VnExpress*, các bài phân tích giáo dục–công nghệ và phản biện cường điệu AI), tạp chí *Tia Sáng* (phân tích chính sách khoa học–công nghệ, sandbox và thực thi thể chế) và phóng sự/bình luận trên *Tuổi Trẻ* (đã ghi metadata trong [nguồn đọc về văn phong](../sources.md)).
- **Đặc trưng hành văn quan sát được:**
  - **Mở bài bằng điểm nghẽn hoặc nghịch lý cụ thể:** tác giả nêu thẳng câu hỏi chính sách, mâu thuẫn giữa quy định trên giấy và chi phí tuân thủ ngoài thực tế, hoặc số liệu có nguồn thay vì mở bằng lời dẫn sáo kiểu *"Trong bối cảnh hiện nay..."*.
  - **Tách rạch ròi sự kiện đã kiểm chứng với lập luận cá nhân:** số liệu, mốc ngân sách hay quy định được đặt cạnh điều kiện áp dụng; nhận định phản biện đi thẳng vào cơ chế vận hành thay vì dùng chuỗi liên từ giáo khoa (*"Ngoài ra / Bên cạnh đó / Hơn nữa"*).
  - **Giữ độ dè dặt (hedging) dựa trên bằng chứng và tránh kết bài hô khẩu hiệu:** kết bài thường chốt lại một điều kiện thực thi hoặc hệ quả chính sách có căn cứ, không nhảy sang lời kêu gọi đạo lý rỗng (*"Hãy cùng nhau chung tay..."*, *"Chỉ khi đó chúng ta mới có thể..."*).

---

## 2. Blog cá nhân, tản văn và chia sẻ trải nghiệm dài

- **Nguồn tham chiếu đã đọc:** chia sẻ nghề viết và nhịp kể của Nguyễn Ngọc Tư (*Nhân Dân / Thời Nay*) và nhà báo Nguyễn Khắc Cường (*Mực Tím / Tuổi Trẻ*), cùng mạch tản văn, quan điểm cá nhân trên cộng đồng viết trẻ *Spiderum*.
- **Đặc trưng hành văn quan sát được:**
  - **Đi vào chi tiết nhỏ hoặc một khoảnh khắc có thật ở câu mở:** thay vì tóm tắt bài học trước rồi mới kể, bài viết thật thường mở bằng một cảnh sinh hoạt, một vật cụ thể hay một câu băn khoăn khiến người đọc tự đi vào mạch nghĩ.
  - **Nhịp câu co giãn tự nhiên (dài–ngắn xen kẽ):** có câu dài kéo theo suy ngẫm nối với câu rất ngắn đứng một mình để tạo khoảng lặng; không được "chuẩn hóa" về cùng độ dài đều tăm tắp hay gộp hết thành văn báo cáo.
  - **Giữ nhất quán ngôi kể và góc nhìn chủ quan:** không ép tác giả đổi từ `"tôi"` hoặc `"mình"` sang `"chúng ta"` vô danh; tuyệt đối không tự bịa thêm kỷ niệm, cảm xúc hay chi tiết đời tư để làm đoạn văn nghe "ấm hơn".

---

## 3. Review và phê bình sản phẩm, sách, phim

- **Nguồn tham chiếu đã đọc:** các bài trải nghiệm dài hạn (*sau 1–6 tháng dùng thực tế*) trên *Tinh tế*, cùng bài phê bình sách, phim trên *Tuổi Trẻ* và *Spiderum*.
- **Đặc trưng hành văn quan sát được:**
  - **Neo nhận xét vào bối cảnh sử dụng thật:** nói rõ dùng bao lâu, vào việc gì, trong điều kiện giá hoặc cấu hình nào trước khi khen hay chê.
  - **Khen–chê có tiêu chí và đối trọng cụ thể:** điểm cộng luôn đi kèm thao tác/cảm giác cầm nắm hoặc chi tiết tác phẩm cụ thể; điểm trừ được nêu thẳng chứ không né tránh bằng những câu khen sáo rỗng (*"xứng đáng từng đồng"*, *"lựa chọn hoàn hảo cho mọi nhu cầu"*, *"một kiệt tác thực sự"*).
  - **Cấm giả vờ trải nghiệm hoặc thổi phồng chưa có căn cứ:** nếu bản nháp đưa nhận xét cực đoan nhưng thiếu tiêu chí, thời gian dùng hay so sánh, phải chuyển sang `review_comment` để tác giả bổ sung căn cứ thay vì tự gọt lại thành câu PR an toàn.

---

Phần vận dụng biên tập chi tiết nằm trong [bình luận, tản văn và review](../../skills/humanizer-vi/references/commentary-essay-review.md); 2 pattern mới (`VI-HUM-D07`, `VI-HUM-L05`) nằm trong `patterns/humanizer.yml` và 10 ca kiểm thử đối chiếu nằm trong `benchmarks/cases/commentary-essay-review.jsonl`.
