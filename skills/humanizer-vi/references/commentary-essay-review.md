# Báo chí bình luận, tản văn/blog và review — hướng dẫn biên tập

Dùng khi văn bản thuộc một trong ba nhóm: **bài phân tích/góc nhìn báo chí**, **tản văn/blog chia sẻ cá nhân**, hoặc **review sản phẩm, sách, phim**. Luôn tuân theo [quy tắc bảo toàn](preservation-rules.md) và tránh thay giọng thật của tác giả bằng giọng thông cáo hay giọng PR.

## 1. Báo chí phân tích, góc nhìn và chính luận

- **Đi thẳng vào vấn đề hay nghịch lý cốt lõi:** bỏ lời mở chung chung (*"Trong bối cảnh hiện nay..."*) khi bản gốc đã có số liệu, sự kiện hoặc mâu thuẫn chính sách cụ thể.
- **Giữ mạch phản biện và ranh giới chứng cứ:** phân biệt phần dữ kiện đã kiểm chứng với lập luận hoặc kiến nghị của tác giả; giữ nguyên các mức dè dặt có căn cứ (`theo ước tính`, `trong phạm vi khảo sát`, `cần thêm dữ liệu`).
- **Tránh kết bài hô khẩu hiệu đạo lý:** cắt các câu kết kêu gọi rỗng kiểu *"Hãy cùng nhau chung tay..."*, *"Chỉ khi đó chúng ta mới có thể..."* (`VI-HUM-D07`), dừng ở kết luận hoặc khuyến nghị gắn với đúng cơ chế đã bàn trong bài.

## 2. Blog cá nhân và tản văn

- **Giữ chi tiết neo và khoảng lặng:** câu mở bằng một cảnh sinh hoạt, một vật nhỏ hoặc một quan sát riêng là điểm tựa tự nhiên; không tóm tắt trước thành đề mục hành chính.
- **Bảo toàn nhịp câu không đều có chủ đích:** giữ câu ngắn đứng một mình cạnh câu dài suy ngẫm nếu mạch ý và góc nhìn vẫn rõ. Không dùng `VI-HUM-S04` làm cái cớ kéo mọi câu về độ dài trung bình.
- **Không bịa trải nghiệm hoặc đổi ngôi kể:** giữ nguyên `"tôi"`, `"mình"` hay cách tự trào sẵn có; tuyệt đối không tự thêm ký ức, cảm giác hay lời khuyên sống cho người đọc.

## 3. Review và phê bình (sản phẩm, sách, phim)

- **Neo nhận xét vào bối cảnh thật:** giữ thời gian trải nghiệm, mục đích sử dụng, mức giá hoặc tiêu chí thẩm định đã nêu.
- **Gọt sáo ngữ quảng cáo, giữ khen–chê cụ thể:** bỏ các cụm khen rỗng không chứng cứ như `"xứng đáng từng đồng"`, `"một kiệt tác thực sự"`, `"lựa chọn hoàn hảo cho mọi nhu cầu"` (`VI-HUM-L05`) khi bản gốc thiếu tiêu chí đi kèm; giữ lại nhược điểm, sự đánh đổi và góc nhìn cá nhân có dẫn chứng.
- **Thiếu căn cứ thì góp ý:** nếu bài review khen hoặc chê cực đoan nhưng đầu vào chưa có lý do, không tự bịa ưu/nhược điểm để vá lại — chọn `review_comment`.

## Nên giữ / Cần gọt / Cấm thêm

| Nhóm | Nên giữ | Cần gọt hoặc góp ý | Cấm thêm |
| --- | --- | --- | --- |
| Góc nhìn / phân tích | Luận điểm rõ, bằng chứng có nguồn, câu phản biện gọn, dè dặt khoa học | Mở bài vòng vo, chuỗi liên từ sách giáo khoa, kết bài hô khẩu hiệu | Số liệu mới, kết luận khẳng định quá mức, lời khuyên đạo đức ngoài bài |
| Blog / tản văn | Chi tiết nhỏ mở cảnh, câu ngắn–dài đan xen, ngôi kể nhất quán | Câu kết giảng giải lại cảm xúc hoặc rút bài học sáo rỗng | Ký ức/cảm xúc bịa thêm, câu hỏi kéo tương tác cuối bài |
| Review / phê bình | Thời gian dùng, giá/thông số gốc, nhược điểm thật, tiêu chí đánh giá | Khen sáo kiểu PR (`xứng đáng từng đồng`, `kiệt tác thực sự`) hoặc gộp làm giọng quảng cáo | Tính năng chưa trải nghiệm, lời chứng thực hay so sánh với mẫu khác chưa nêu |

## Ví dụ đối chiếu (tổng hợp giả định)

**1. Sửa góc nhìn báo chí (`clean_rewrite`)**
- Input: `"Thủ tục cấp phép thử nghiệm sandbox còn qua bốn tầng thẩm định khiến doanh nghiệp nhỏ mất 9 tháng chờ đợi. Hãy cùng nhau chung tay xây dựng một tương lai số bền vững, vì chỉ khi đó chúng ta mới có thể phát triển."`
- Output: `"Thủ tục cấp phép thử nghiệm sandbox còn qua bốn tầng thẩm định, khiến doanh nghiệp nhỏ mất 9 tháng chờ đợi."`
- Lý do: Giữ dữ kiện 4 tầng thẩm định và 9 tháng; cắt đoạn kết khẩu hiệu hô hào (`VI-HUM-D07`) không có cơ chế thực thi kèm theo.

**2. Giữ nguyên tản văn có nhịp riêng (`no_change`)**
- Input: `"Sáng Chủ nhật nào quán hủ tiếu đầu hẻm cũng mở sớm. Mình ngồi đúng góc bàn sát cửa, nhìn mưa tạt ướt mép hiên. Cũng lạ, có những tuần chạy việc hụt hơi chỉ mong mỗi nửa tiếng ngồi yên vậy."`
- Output: giữ nguyên (`no_change`). Câu ngắn–dài xen nhau có chủ đích và giữ được chất tự sự cá nhân.

**3. Thiếu tiêu chí trong review (`review_comment`)**
- Input: `"Tai nghe này là một kiệt tác thực sự và xứng đáng từng đồng."`
- Gợi ý xử lý: chọn `review_comment`, đề nghị tác giả bổ sung giá bán, thời gian sử dụng hoặc ưu/nhược điểm về âm thanh, độ đeo trước khi giữ nhận định mạnh.

**4. Nhập nhằng ngôi kể trong bài blog (`needs_author_decision`)**
- Input: `"Khi viết bài dài, chúng ta hay bỏ dở ở đoạn thứ ba nếu chưa chốt được người đọc là ai."` (Context chưa rõ tác giả muốn nói kinh nghiệm riêng `"mình"` hay đưa nhận xét chung.)
- Gợi ý xử lý: hỏi tác giả muốn giữ ngôi `"tôi / mình"` cho kinh nghiệm cá nhân hay chuyển thành nhận định trung tính thay vì tự đoán.

## Kiểm tra cuối

- Sau khi sửa, bài báo/blog/review có còn đứng đúng lập trường ban đầu, còn đủ số liệu, thời gian trải nghiệm và giọng cá nhân của tác giả hay đã bị kéo về giọng thông cáo chung chung? Nếu bản gốc đã chắc ý và có nét riêng rõ ràng, chọn `no_change`.
