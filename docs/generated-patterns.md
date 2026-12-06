# Danh mục pattern (được sinh tự động)

> Không sửa trực tiếp file này. Chạy `python scripts/generate_pattern_docs.py` sau khi đổi YAML.

## VI-GRA-C01: `cac-nhung-chong-nhau`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dùng đồng thời "các" và "những" trước cùng một danh từ mà không có chức năng riêng.
- Rewrite strategy:
  - Giữ "các" cho tập xác định hoặc "những" cho một số phần tử tùy ý nghĩa.
- Good examples:
  - `clean_rewrite`: Các tài liệu này cần được lưu lại.
  - `clean_rewrite`: Những nhân viên trên đều đã xử lý yêu cầu.
- Exceptions:
  - Nội dung trích dẫn nguyên văn hoặc đang phân tích chính lỗi này.

## VI-GRA-C02: `boi-vi-cho-nen`

- Skill: `grammar-checker-vi`
- Finding type: `preference`
- Scope / aggregation: `sentence` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Kết hợp "bởi vì" và "cho nên" trong câu ngắn khi một vế nối đã đủ rõ.
- Rewrite strategy:
  - Giữ một đầu nối khi câu viết cần gọn; giữ cả hai nếu nhịp nói hoặc cấu trúc dài cần đánh dấu.
- Good examples:
  - `clean_rewrite`: Vì trời mưa, trận đấu bị hoãn.
  - `clean_rewrite`: Máy hết pin nên dữ liệu chưa đồng bộ.
- Exceptions:
  - Văn nói, lời thoại, câu dài cần đánh dấu rõ hai vế hoặc phong cách tác giả.

## VI-GRA-C03: `tham-chieu-dieu-nay-day-dac`

- Skill: `grammar-checker-vi`
- Finding type: `warning`
- Scope / aggregation: `paragraph` / `count`
- Severity / confidence: `medium` / `low`
- False-positive risk: `high`
- Tóm tắt: Lặp "điều này" nhiều lần khi phần được tham chiếu có thể không rõ.
- Rewrite strategy:
  - Gọi tên sự việc được tham chiếu khi có hơn một tiền tố hợp lý; nếu chưa rõ thì hỏi tác giả.
- Good examples:
  - `clean_rewrite`: Việc máy chủ dừng giữa lúc sao lưu làm nhóm lo ngại.
    - Context: Nhóm xác nhận việc máy chủ dừng là nguyên nhân gây lo ngại.
  - `clean_rewrite`: Tin Mai nghỉ việc khiến quản lý bất ngờ.
    - Context: Lan xác nhận Mai là người đã nghỉ.
- Exceptions:
  - Khi câu trước chỉ có một mệnh đề và tham chiếu không thể hiểu theo cách khác.

## VI-GRA-C04: `dau-phay-tach-chu-vi`

- Skill: `grammar-checker-vi`
- Finding type: `heuristic`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `medium` / `low`
- False-positive risk: `high`
- Tóm tắt: Dấu phẩy có thể đang tách chủ ngữ khỏi vị ngữ mà không có thành phần chen giữa.
- Rewrite strategy:
  - Đọc cấu trúc câu; xóa dấu phẩy chỉ khi không có mệnh đề hoặc thành phần chen hợp lệ.
- Good examples:
  - `clean_rewrite`: Báo cáo mới của nhóm đã được gửi sáng nay.
  - `clean_rewrite`: Hệ thống theo dõi đơn hàng và sẽ gửi cảnh báo khi có lỗi.
- Exceptions:
  - Khi giữa chủ ngữ và vị ngữ có thành phần chen, chú thích hoặc mệnh đề phụ.

## VI-GRA-C05: `cap-tu-noi-khong-khop`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dùng "không những/không chỉ ... nhưng còn" thay vì cặp tương ứng "... mà còn".
- Rewrite strategy:
  - Đổi "nhưng còn" thành "mà còn", hoặc viết lại hai vế bằng một cấu trúc song song khác.
- Good examples:
  - `clean_rewrite`: Phương án không những tiết kiệm chi phí mà còn rút ngắn thời gian xử lý.
  - `clean_rewrite`: Công cụ nhanh và dễ sử dụng.
- Exceptions:
  - Trích dẫn nguyên văn hoặc nội dung đang phân tích chính cấu trúc này.

## VI-GRA-C06: `vi-vay-nen`

- Skill: `grammar-checker-vi`
- Finding type: `preference`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `medium`
- Tóm tắt: Dùng đồng thời "vì vậy" và "nên" khi một từ nối đã đủ thể hiện quan hệ kết quả.
- Rewrite strategy:
  - Giữ "vì vậy" hoặc "nên" khi cả hai cùng chỉ kết quả. Nếu "nên" đang khuyên một hành động, giữ nguyên.
- Good examples:
  - `clean_rewrite`: Vì vậy, công ty sẽ áp dụng phương án mới.
  - `clean_rewrite`: Máy hết pin nên dữ liệu chưa được đồng bộ.
  - `no_change`: Vì vậy, nên sao lưu dữ liệu trước khi nâng cấp.
    - Reason: "nên" ở đây là lời khuyên, không phải từ nối kết quả thừa.
  - `no_change`: Vì vậy, nên chọn người có kinh nghiệm.
    - Reason: "nên" khuyên một hành động; "có" trong "có kinh nghiệm" không phải trợ từ kết quả.
  - `no_change`: Vì vậy, nên nghỉ. Tôi sẽ quay lại.
    - Reason: Không đọc trợ từ ở câu sau để kết luận "nên" thừa.
  - `no_change`: Vì vậy, nên chọn người đã làm việc ở đây.
    - Reason: "đã" nằm trong mệnh đề bổ nghĩa, không biến "nên" thành liên từ kết quả thừa.
  - `no_change`: Vì vậy, nên chọn máy được bảo hành.
    - Reason: "được" trong "được bảo hành" không đủ để kết luận "nên" thừa.
  - `no_change`: Vì vậy, nên mua máy đang giảm giá.
    - Reason: Không đủ chắc "nên" là liên từ kết quả chỉ vì động từ không nằm trong danh sách có sẵn.
  - `no_change`: Vì vậy, nên thuê người đã có kinh nghiệm.
    - Reason: "nên thuê" là lời khuyên; "đã" nằm trong mệnh đề bổ nghĩa.
  - `no_change`: Vì vậy, nên ưu tiên máy được bảo hành.
    - Reason: Giữ nguyên khi không tách được vai trò khuyến nghị và liên từ kết quả.
  - `no_change`: Vì vậy, nên công bố bản đã duyệt.
    - Reason: "công bố" là động từ; không suy chủ ngữ từ âm tiết "công".
  - `no_change`: Vì vậy, nên công nhận người đã đóng góp.
    - Reason: "công nhận" là động từ khuyến nghị, không phải chủ ngữ "công ty".
  - `no_change`: Vì vậy, nên dự thi khi đã chuẩn bị kỹ.
    - Reason: "dự thi" là động từ; không suy chủ ngữ từ âm tiết "dự".
- Exceptions:
  - Khi "nên" mang nghĩa khuyến nghị; lời thoại cần giữ nguyên khẩu ngữ hoặc trích dẫn nguyên văn. Nếu không tách được hai vai trò, giữ nguyên.

## VI-GRA-L01: `lap-tu-lien-tiep`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Một từ bị lặp ngay cạnh nhau do lỗi gõ hoặc sửa câu chưa hết.
- Rewrite strategy:
  - Xóa một lần lặp sau khi chắc hai từ không thuộc cấu trúc nhấn mạnh có chủ đích.
- Good examples:
  - `clean_rewrite`: Nhóm sẽ gửi kết quả vào chiều nay.
  - `clean_rewrite`: Hệ thống đang khởi động lại.
  - `no_change`: Người người, nhà nhà đều hướng về quê.
    - Reason: Phép lặp có nghĩa, không phải lỗi gõ.
  - `no_change`: Bạn cứ từ từ đọc báo cáo.
    - Reason: Từ láy "từ từ" nằm trong exclude_phrases.
- Exceptions:
  - Phép lặp biểu cảm, từ láy, lời thoại, thơ hoặc ví dụ đang phân tích chính từ đó.

## VI-GRA-L02: `chuan-doan-sai-chinh-ta`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `high` / `high`
- False-positive risk: `low`
- Tóm tắt: Viết "chuẩn đoán" khi nghĩa cần dùng là hoạt động chẩn đoán bệnh hoặc lỗi.
- Rewrite strategy:
  - Đổi thành "chẩn đoán" khi nói đến việc xác định bệnh, tình trạng hoặc nguyên nhân lỗi.
- Good examples:
  - `clean_rewrite`: Bác sĩ chẩn đoán bệnh nhân bị viêm phổi.
  - `clean_rewrite`: Công cụ hỗ trợ chẩn đoán lỗi mạng.
- Exceptions:
  - Trích dẫn nguyên văn, tên riêng hoặc nội dung đang minh họa lỗi chính tả.

## VI-GRA-L03: `sat-nhap-sai-chinh-ta`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Viết "sát nhập" khi nghĩa phổ thông cần dùng là "sáp nhập".
- Rewrite strategy:
  - Đổi thành "sáp nhập" nếu không phải tên riêng hoặc trích dẫn.
- Good examples:
  - `clean_rewrite`: Hai phòng ban sẽ sáp nhập từ tháng 8.
  - `clean_rewrite`: Kế hoạch sáp nhập đã được công bố.
- Exceptions:
  - Tên tác phẩm, trích dẫn hoặc dữ liệu cần giữ nguyên chính tả nguồn.

## VI-GRA-P01: `khoang-trang-truoc-dau-cau`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Có khoảng trắng thừa trước dấu chấm, phẩy, hỏi, than, hai chấm hoặc chấm phẩy.
- Rewrite strategy:
  - Xóa khoảng trắng trước dấu câu, trừ khi nội dung thuộc code hoặc dữ liệu đặc thù.
- Good examples:
  - `clean_rewrite`: Báo cáo đã xong, vui lòng kiểm tra.
  - `clean_rewrite`: Bạn đã nhận được email chưa?
- Exceptions:
  - Code, biểu thức, dữ liệu nguyên bản hoặc style typography chuyên biệt.

## VI-GRA-P02: `thieu-khoang-trang-sau-dau-cau`

- Skill: `grammar-checker-vi`
- Finding type: `error`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `medium`
- Tóm tắt: Thiếu khoảng trắng sau dấu câu khi một từ mới bắt đầu trên cùng dòng.
- Rewrite strategy:
  - Thêm một khoảng trắng sau dấu câu nếu đây không phải số, URL, code hay viết tắt.
- Good examples:
  - `clean_rewrite`: Bản A đã duyệt, bản B còn chờ.
  - `clean_rewrite`: Lưu ý: không tắt máy.
  - `no_change`: Gửi hotro@example.com hoặc xem README.md tại TP.HCM.
    - Reason: Email, tên tệp và viết tắt giữ dấu chấm sát chữ.
- Exceptions:
  - Số thập phân, URL, email, phiên bản, code, identifier, tên tệp và viết tắt như TP.HCM.

## VI-GRA-P03: `dau-cau-lap`

- Skill: `grammar-checker-vi`
- Finding type: `preference`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Lặp nhiều dấu hỏi hoặc dấu than trong văn bản không cần nhấn mạnh cảm xúc.
- Rewrite strategy:
  - Giữ một dấu; nếu cảm xúc có chủ đích trong mạng xã hội thì để nguyên.
- Good examples:
  - `clean_rewrite`: Vui lòng gửi báo cáo ngay!
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Vì sao hệ thống dừng?
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Hội thoại, mạng xã hội, trích dẫn và văn chương dùng dấu lặp có chủ đích.

## VI-GRA-P04: `ngoac-khong-can`

- Skill: `grammar-checker-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Ngoặc hoặc dấu nháy mở/đóng không cân; cần người viết kiểm tra, không tự đoán chỗ đóng.
- Rewrite strategy:
  - Đánh dấu để người viết kiểm tra. Không tự thêm dấu đóng hay đổi vị trí ngoặc.
- Good examples:
  - `no_change`: Báo cáo “quý 3” vẫn chưa đóng.
  - `no_change`: Xem [hướng dẫn](https://example.com/docs).
    - Reason: Link Markdown cân ngoặc; URL không được che mất dấu đóng.
  - `no_change`: Truy cập "https://example.com" để đọc thêm.
    - Reason: URL trong ngoặc kép không được nuốt dấu đóng.
  - `no_change`: Truy cập “https://example.com” để đọc thêm.
    - Reason: URL trong ngoặc kép cong không được nuốt dấu đóng.
  - `no_change`: Xem https://example.com/a(b) để biết thêm.
    - Reason: Ngoặc thuộc đường dẫn URL phải được che cùng nhau.
  - `no_change`: Kết nối http://[::1]:8000/ để thử.
    - Reason: Ngoặc vuông của IPv6 thuộc URL, không phải ngoặc thiếu cặp.
  - `no_change`: 1) Mở ứng dụng. 2) Chọn báo cáo.
    - Reason: Dấu đóng trong ký hiệu đánh số không phải ngoặc đơn cần cặp.
  - `review_comment`: Cần người viết kiểm tra ngoặc đơn, không tự thêm dấu đóng.
    - Reason: Không tự đoán vị trí đóng.
- Exceptions:
  - Code, biểu thức, emoji, và trích đoạn cố ý để mở.

## VI-HUM-D01: `mo-bai-thong-bao-noi-dung`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Mở bài thông báo "trong bài viết này" thay vì đi thẳng vào chủ đề.
- Rewrite strategy:
  - Mở bằng vấn đề, kết luận chính hoặc bối cảnh cụ thể.
- Good examples:
  - `clean_rewrite`: Cache giữ dữ liệu đã đọc để giảm số lần truy cập nguồn.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Ba nguyên tắc này giúp API thay đổi mà không phá client cũ.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Trong syllabus, proposal hoặc tài liệu dài cần nêu rõ phạm vi và cấu trúc.

## VI-HUM-D02: `ket-bai-xa-giao`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Kết thúc bằng lời xã giao chung chung không bổ sung hành động hoặc thông tin.
- Rewrite strategy:
  - Kết ở thông tin cuối cùng hoặc nêu bước tiếp theo có thật.
- Good examples:
  - `clean_rewrite`: Cấu hình mới có hiệu lực từ lần khởi động tiếp theo.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Nhóm sẽ chốt phương án tại cuộc họp ngày 25 tháng 7.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Trong thư cá nhân hoặc trao đổi chăm sóc khách hàng khi lời chúc phù hợp quan hệ.

## VI-HUM-D03: `dan-nguon-mo-ho`

- Skill: `humanizer-vi`
- Finding type: `warning`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `high` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Gán nhận định cho "các chuyên gia" hoặc "nhiều nghiên cứu" mà không xác định nguồn.
- Rewrite strategy:
  - Nêu nguồn có sẵn; nếu không có, thu hẹp tuyên bố hoặc đánh dấu cần nguồn.
- Good examples:
  - `review_comment`: Cần bổ sung nguồn cụ thể cho nhận định rằng phương pháp hoàn toàn an toàn.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `review_comment`: Cần xác định các nghiên cứu về tác động của mô hình lên năng suất.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi nguồn đã được nêu rõ ở câu ngay trước và cụm này chỉ tham chiếu lại.

## VI-HUM-D04: `mo-bai-video-khuon-mau`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Mở bài video hoặc vlog theo khuôn thông báo nội dung thay vì đi thẳng vào tình huống.
- Rewrite strategy:
  - Mở thẳng bằng câu hỏi, tình huống tại chỗ hoặc chi tiết chính của cảnh quay.
- Good examples:
  - `clean_rewrite`: Vì sao pin điện thoại tụt nhanh vào mùa lạnh?
    - Reason: Đi thẳng vào câu hỏi trọng tâm ở giây đầu mà không tự thêm dữ kiện mới.
  - `clean_rewrite`: Đây là cách dọn file cấu hình bị trùng.
    - Reason: Vào thẳng nội dung thực hành như lời thoại nói.
  - `no_change`: Quán này đóng lúc 22:00, mà bếp nghỉ từ 21:30 lận.
    - Reason: Mở thẳng bằng tình huống và số liệu thực tế trong vlog.
- Exceptions:
  - Video chuỗi nhiều tập cần nhắc rõ phạm vi tập đang xem ngay ở câu đầu.

## VI-HUM-D05: `giai-thich-tro-dua-khuon-ai`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Chèn câu bình luận giải thích sự hài hước hoặc mỉa mai theo khuôn AI, làm mất điểm rơi câu đùa.
- Rewrite strategy:
  - Cắt phần bình luận thừa và giữ nguyên điểm dừng ở chi tiết gây chênh.
- Good examples:
  - `clean_rewrite`: Cả nhóm họp 3 tiếng chỉ để đổi cỡ chữ tiêu đề từ 14 lên 16.
    - Reason: Dừng đúng điểm rơi anti-climax mà không bình luận giải thích thêm.
  - `no_change`: Nhờ tinh thần quyết liệt cắt giảm thủ tục, quy trình xin cấp một chiếc bút bi nay chỉ còn sáu chữ ký và ba tuần chờ đợi.
    - Reason: Giữ giọng khen ngược và liệt kê bất tương xứng mà không giảng giải.
- Exceptions:
  - Bài phân tích phê bình văn học cần gọi tên thủ pháp nghịch lý hoặc mỉa mai một cách tường minh.

## VI-HUM-D06: `rao-truoc-chong-cheo`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Chồng nhiều lớp rào trước kiểu "không thể phủ nhận thực tế rằng" hoặc "về cơ bản mà nói thì" trước khi vào ý chính.
- Rewrite strategy:
  - Bỏ cụm mở rào trước để đi thẳng vào mệnh đề chính, chỉ giữ độ dè dặt khi chứng cứ thực sự có giới hạn.
- Good examples:
  - `clean_rewrite`: Chi phí máy chủ tăng 15% trong quý vừa qua.
    - Reason: Giữ nguyên mức tăng 15% và loại bỏ cụm rào trước thừa.
  - `no_change`: Số liệu tháng 11 mới phản ánh nhóm thử nghiệm nội bộ, chưa đại diện cho toàn bộ khách hàng.
    - Reason: Giới hạn phạm vi dựa trên căn cứ thật, không dùng sáo ngữ rào trước.
- Exceptions:
  - Lời thoại nhân vật cố ý diễn đạt ngập ngừng hoặc văn phong khẩu ngữ mô phỏng lời nói.

## VI-HUM-D07: `ket-bai-khau-hieu-dao-ly`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Kết bài bằng khẩu hiệu hô hào chung chung như "hãy cùng nhau chung tay" hoặc "tương lai nằm trong tay chúng ta".
- Rewrite strategy:
  - Chốt lại ở kết luận, hệ quả hoặc bước thực thi cụ thể đã có trong bài thay vì kêu gọi chung chung.
- Good examples:
  - `clean_rewrite`: Thủ tục còn qua bốn tầng thẩm định khiến doanh nghiệp chờ 9 tháng.
    - Reason: Dừng đúng ở dữ kiện chính sách đã có mà không thêm khẩu hiệu.
  - `no_change`: Nếu bỏ bớt hai bước xác nhận giấy, thời gian chờ dự kiến rút từ 9 tháng xuống 3 tuần.
    - Reason: Kết thúc bằng dự kiến giải pháp gắn với cơ chế thực thi.
- Exceptions:
  - Lời phát biểu vận động cộng đồng hoặc bài kêu gọi quyên góp cần lời hiệu triệu trực tiếp.

## VI-HUM-D08: `dong-cam-cskh-khuon-mau`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `paragraph` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Lặp lời đồng cảm CSKH rập khuôn dài dòng như "vô cùng thấu hiểu sự bất tiện" hay "sự hài lòng của quý khách luôn là ưu tiên hàng đầu".
- Rewrite strategy:
  - Giữ lời ghi nhận ngắn đúng mức, đặt trạng thái kiểm tra và bước tiếp theo có thật ngay đầu câu trả lời.
- Good examples:
  - `clean_rewrite`: Bộ phận kỹ thuật đã mở lại đơn hàng để kiểm tra trong chiều nay. Mong bạn thông cảm vì sự bất tiện này.
    - Reason: Đặt thông tin xử lý lên trước và giữ lời ghi nhận vừa đủ.
  - `no_change`: Em đã kiểm tra đơn hàng và bên vận chuyển hẹn giao lại trước 17:00 hôm nay.
    - Reason: Trả lời thẳng đúng lượt và nêu rõ mốc thời gian tiếp theo.
- Exceptions:
  - Thư xin lỗi chính thức cấp doanh nghiệp về sự cố diện rộng cần giữ phần mở đầu theo mẫu truyền thông đã duyệt.

## VI-HUM-D09: `mo-bai-tu-hoi-cau-tuong-tac`

- Skill: `humanizer-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `low`
- Tóm tắt: Mở bài bằng câu hỏi tu từ sáo ("Bạn đã bao giờ tự hỏi...") hoặc chốt bằng lời kêu gọi bình luận công thức.
- Rewrite strategy:
  - Đi thẳng vào tình huống hoặc nhận xét cốt lõi ở câu đầu; nếu cần hỏi cộng đồng, đặt câu hỏi cụ thể gắn với trải nghiệm thực tế.
- Good examples:
  - `clean_rewrite`: Cuối quý vừa rồi nhóm tôi cắt bớt ba cuộc họp định kỳ để giải phóng thời gian làm việc trực tiếp.
    - Reason: Đi thẳng vào sự việc và lý do cụ thể.
  - `no_change`: Bạn nào chạy PostgreSQL 16 trên Ubuntu 24.04 từng gặp lỗi này chưa?
    - Reason: Câu hỏi kỹ thuật cụ thể tới cộng đồng, không dùng mẫu sáo.
- Exceptions:
  - Bài khảo sát cộng đồng chủ đích cần lời mời góp ý ở phần bình luận và đã gắn đúng ngữ cảnh.

## VI-HUM-L01: `dong-vai-tro-trong-viec`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `phrase` / `density`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lạm dụng cấu trúc "đóng vai trò ... trong việc" khi một động từ trực tiếp rõ hơn.
- Rewrite strategy:
  - Xác định hành động thật rồi đưa động từ đó lên làm vị ngữ chính.
  - Giữ mức độ quan trọng nếu văn bản có căn cứ cho đánh giá ấy.
  - Chỉ nêu hành động cụ thể khi input hoặc context đã có; thiếu thông tin thì góp ý hoặc giữ nguyên, không thay bằng một cụm trừu tượng khác.
- Good examples:
  - `review_comment`: Cần nêu rõ tính năng cải thiện mặt nào của hiệu suất nếu muốn viết cụ thể hơn; câu hiện tại chỉ khẳng định vai trò quan trọng.
    - Reason: Không bịa cơ chế hoặc chỉ đổi sang một cụm trừu tượng tương đương.
  - `no_change`: Người quản lý đóng vai trò then chốt trong việc duy trì tiến độ.
    - Reason: Có thể giữ khi văn bản đang phân tích vai trò và chưa cung cấp hành động cụ thể; một tín hiệu đơn lẻ không buộc phải sửa.
- Exceptions:
  - Khi văn bản thực sự phân tích vai trò của một người, bộ phận hoặc chức năng.

## VI-HUM-L02: `boi-canh-khong-ngung-phat-trien`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Câu mở bằng "trong bối cảnh không ngừng phát triển" nhưng không nêu thay đổi cụ thể.
- Rewrite strategy:
  - Nêu thay đổi, mốc thời gian hoặc áp lực cụ thể; nếu không có thì bỏ lời dẫn.
- Good examples:
  - `clean_rewrite`: Doanh nghiệp cần đổi mới.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Kỹ năng số rất quan trọng.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi câu sau định nghĩa rõ xu hướng và lời dẫn giúp liên kết với đoạn trước.

## VI-HUM-L03: `loi-khen-chung-chung`

- Skill: `humanizer-vi`
- Finding type: `warning`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Dùng nhiều lời khen như "đột phá" hoặc "vượt trội" mà không có căn cứ trong văn bản.
- Rewrite strategy:
  - Thay lời khen bằng đặc tính, kết quả hoặc bằng chứng đã có trong đầu vào.
- Good examples:
  - `review_comment`: Cần có tiêu chí so sánh trước khi gọi hiệu năng “vượt trội”; thông tin hiện có chỉ xác nhận công cụ xử lý 2.000 bản ghi mỗi phút trong thử nghiệm nội bộ.
    - Reason: Không xóa đánh giá của tác giả hoặc biến dữ kiện thành câu thay thế khi thiếu căn cứ.
  - `review_comment`: Cần có tiêu chí chất lượng trước khi gọi gói này “đẳng cấp”; thông tin hiện có chỉ xác nhận bảo hành 24 tháng và hỗ trợ trong giờ hành chính.
    - Reason: Không tự quyết định bỏ lập trường đánh giá khi chưa có bằng chứng.
- Exceptions:
  - Khi đây là trích dẫn, slogan đã duyệt hoặc lời đánh giá có nguồn và tiêu chí rõ.

## VI-HUM-L04: `ne-dong-tu-la-hoa-my`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Né chữ "là" đơn giản bằng cụm hoa mỹ kiểu "tự hào sở hữu", "đóng vai trò như một" hoặc "đứng như một biểu tượng của".
- Rewrite strategy:
  - Đổi về "là" hoặc động từ mô tả trực tiếp chức năng, giữ nguyên số liệu và sự kiện gốc.
- Good examples:
  - `clean_rewrite`: Quán cà phê nhỏ này có thực đơn gồm 12 món rang xay tại chỗ.
    - Reason: Nói thẳng sự kiện có sẵn mà không tô vẽ cảm xúc.
  - `no_change`: Thiết kế này được xem như phương án dự phòng khi mất kết nối mạng.
    - Reason: Cụm trung tính gọi đúng chức năng kỹ thuật, không mắc lối hoa mỹ.
- Exceptions:
  - Trích dẫn phát ngôn thương hiệu, diễn văn kỷ niệm hoặc bài PR có ý định biểu cảm đã duyệt.

## VI-HUM-L05: `khen-review-sao-rong`

- Skill: `humanizer-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dùng cụm khen review sáo rỗng kiểu "xứng đáng từng đồng", "một kiệt tác thực sự" hoặc "lựa chọn hoàn hảo cho mọi nhu cầu".
- Rewrite strategy:
  - Thay bằng trải nghiệm, thông số, mức giá hoặc tiêu chí đánh giá đã có; nếu đầu vào thiếu căn cứ, chuyển sang review_comment.
- Good examples:
  - `clean_rewrite`: Bàn phím gõ êm và giữ pin được 10 ngày ở mức đèn nền 30%.
    - Reason: Giữ nhận xét gắn với thông số trải nghiệm và cắt lời tâng bốc sáo.
  - `no_change`: Pin trụ gần ba tuần khi đọc mỗi tối, bù lại vỏ lưng nhựa hơi bám mồ hôi tay.
    - Reason: Nêu rõ ưu–nhược điểm thực tế không dùng từ sáo PR.
- Exceptions:
  - Trích dẫn nguyên văn khẩu hiệu quảng cáo của nhà sản xuất được đặt trong ngoặc kép để phân tích.

## VI-HUM-L06: `tu-ngu-truyen-cam-hung-sao-rong`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp cụm từ truyền cảm hứng và "chữa lành" sáo rỗng như "hành trình tìm kiếm bản ngã", "giữa một thế giới vội vã" hay "vỗ về đứa trẻ bên trong".
- Rewrite strategy:
  - Giữ các chi tiết thời gian, địa điểm và hành động cụ thể; thay cụm khẩu hiệu cảm xúc bằng diễn đạt trực tiếp có căn cứ trong bài.
- Good examples:
  - `clean_rewrite`: Sau hai ngày ở Đà Lạt không mở máy tính, tôi ngủ đủ giấc hơn và bớt cáu gắt khi quay lại làm việc.
    - Reason: Thay khẩu hiệu chung bằng quan sát sinh hoạt cụ thể.
  - `no_change`: Hành trình tàu hỏa từ Huế vào Đà Nẵng kéo dài gần ba tiếng qua đèo Hải Vân.
    - Reason: Từ "hành trình" dùng đúng nghĩa chuyến đi cụ thể, không thuộc sáo ngữ cảm xúc.
- Exceptions:
  - Trích dẫn lời bài hát, sách self-help hoặc phép nhại có chủ đích trong văn châm biếm.

## VI-HUM-S01: `lap-cau-mo-dau-bang-viec`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `sequence`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Nhiều câu liên tiếp trong cùng đoạn mở bằng cùng một từ, tạo nhịp đều.
- Rewrite strategy:
  - Đưa chủ thể hoặc động từ lên đầu; gộp câu khi chúng cùng một chủ thể.
- Good examples:
  - `clean_rewrite`: Cập nhật giúp giảm lỗi; kiểm thử giúp tăng độ ổn định.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Họp sớm là việc cần thiết; gửi tài liệu trước cũng quan trọng.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi "việc" gọi tên một hành vi đã được định nghĩa trong văn bản pháp lý hoặc phân tích.
  - Danh sách có chủ đích (gạch đầu dòng, đánh số) dùng cùng chủ thể.
  - Tín hiệu nằm ở các đoạn khác nhau.

## VI-HUM-S02: `khong-chi-ma-con-lap`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Lặp cấu trúc "không chỉ ... mà còn" để tạo nhấn mạnh cho các ý bình thường.
- Rewrite strategy:
  - Nêu trực tiếp hai tác động hoặc chọn tác động quan trọng hơn.
- Good examples:
  - `clean_rewrite`: Công cụ mở tệp 2 GB trong 4 giây và có phím tắt cho các thao tác chính.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Khóa học có sáu bài thực hành và một buổi phản biện.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi phép đối sánh là trọng tâm lập luận và không bị lặp trong đoạn.

## VI-HUM-S03: `tu-noi-day-dac`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Dùng dày các từ nối "đồng thời", "qua đó" và "từ đó" dù quan hệ logic đã rõ.
- Rewrite strategy:
  - Giữ từ nối chỉ khi nó diễn đạt quan hệ logic cần thiết; tách câu nếu có quá nhiều mệnh đề.
- Good examples:
  - `clean_rewrite`: Hệ thống lưu log và gửi cảnh báo để giúp nhóm phản hồi, từ đó nâng cao chất lượng.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Nhóm sửa lỗi, cập nhật tài liệu và qua đó tạo ra giá trị.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `no_change`: Nhóm lưu log, đồng thời gửi cảnh báo. Qua đó quy trình rõ hơn. Từ đó chất lượng tăng.
    - Reason: Mỗi đoạn chỉ có một từ nối; không gộp tín hiệu xuyên đoạn.
  - `no_change`: - Nhóm lưu log, đồng thời gửi cảnh báo. - Qua đó, quy trình rõ hơn. - Từ đó, chất lượng tăng.
    - Reason: Danh sách có chủ đích; không gộp tín hiệu giữa các mục.
- Exceptions:
  - Khi phép đối sánh là trọng tâm lập luận và không bị lặp trong đoạn.
  - Tín hiệu nằm ở các đoạn khác nhau.
  - Danh sách có chủ đích (gạch đầu dòng, đánh số).

## VI-HUM-S04: `do-dai-cau-dong-deu`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `variance`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Năm câu trở lên có độ dài gần như nhau, tạo nhịp đều cần người viết đọc lại.
- Rewrite strategy:
  - Đọc thành tiếng và chỉ tách hoặc gộp nơi cấu trúc ý cần thay đổi.
- Good examples:
  - `clean_rewrite`: Nhóm nhận yêu cầu sáng nay, kiểm tra dữ liệu vào buổi trưa và sẽ gửi kết quả cuối ngày. Sau cuộc họp, nhóm lưu biên bản và đóng yêu cầu khi hoàn tất.
  - `clean_rewrite`: Máy chủ ghi log mỗi phút và hệ thống gửi báo cáo mỗi giờ. Nhân viên xem dashboard hằng ngày; bộ phận sao lưu dữ liệu mỗi tuần, còn quản lý rà báo cáo mỗi tháng.
- Exceptions:
  - Checklist, thông số kỹ thuật, văn bản cho người mới đọc hoặc nhịp lặp có chủ đích.

## VI-HUM-S05: `duoi-phan-tu-gop-phan`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp mệnh đề đuôi sau dấu phẩy (", góp phần...", ", phản ánh...", ", khẳng định...") để bình luận thêm ở cuối câu.
- Rewrite strategy:
  - Cắt phần bình luận mở rộng thiếu căn cứ, hoặc tách thành một câu riêng nếu vế sau mang dữ kiện thật.
- Good examples:
  - `clean_rewrite`: Nhóm rút gọn quy trình duyệt đơn từ năm xuống hai bước.
    - Reason: Dừng đúng ở dữ kiện thực tế đã xác nhận.
  - `no_change`: Nhóm hoàn thiện bộ lọc tìm kiếm trong quý 2, qua đó rút ngắn thời gian tra cứu hồ sơ từ 4 phút xuống 30 giây.
    - Reason: Dùng một lần duy nhất trong đoạn và theo sau là dữ kiện thời gian đo được cụ thể.
- Exceptions:
  - Khi vế sau dấu phẩy nêu tác động có căn cứ trực tiếp trong ngữ cảnh và không lặp lại trong cùng đoạn.

## VI-HUM-S06: `doi-lap-dung-san-khong-phai-ma-la`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp khuôn đối lập dựng sẵn "không phải... mà là..." hoặc "tưởng chừng... nhưng thực chất" để tạo cảm giác sâu sắc giả tạo.
- Rewrite strategy:
  - Chỉ giữ một phép đối chiếu khi nó sửa đúng một hiểu lầm có căn cứ; các câu còn lại nêu thẳng ý chính.
- Good examples:
  - `clean_rewrite`: Giữ kỷ luật mỗi sáng và đọc tài liệu đều đặn giúp nhóm xử lý công việc ổn định hơn.
    - Reason: Nêu thẳng hành động và tác dụng thay vì bọc khuôn đối lập.
  - `no_change`: Vấn đề không nằm ở thiếu thiết bị, mà ở lịch bảo trì bị bỏ trống suốt hai quý.
    - Reason: Một phép đối chiếu duy nhất chỉ rõ nguyên nhân thực sự thay cho giả định sai.
- Exceptions:
  - Một phép đối lập đơn lẻ dùng để bác bỏ trực tiếp một ngộ nhận đã nêu trong bài.

## VI-HUM-S07: `ngat-dong-kieu-linkedin-broetry`

- Skill: `humanizer-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `sequence`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Ngắt liên tiếp từ bốn câu ngắn trở lên thành từng đoạn riêng biệt kiểu bài đăng truyền cảm hứng trên mạng xã hội.
- Rewrite strategy:
  - Gộp các câu cùng một ý thành đoạn văn liền mạch; giữ nguyên nếu đó là hội thoại theo lượt, kịch bản đọc hoặc thơ.
- Good examples:
  - `clean_rewrite`: Hôm nay nhóm đã kịp chốt bản phát hành sau một tuần rà từng lỗi nhỏ, và hệ thống chạy ổn định lúc năm giờ chiều.
    - Reason: Gom các câu cùng mạch sự việc thành một đoạn rõ ràng.
  - `no_change`: Khách: Đơn #4821 giao chưa bạn? CSKH: Đơn đã tới kho quận 7 lúc 14:20. Khách: Khoảng mấy giờ nhận được? CSKH: Trong khung 16:00–17:30 hôm nay.
    - Reason: Hội thoại nhiều lượt ngắn theo vai người nói, không phải broetry.
- Exceptions:
  - Hội thoại theo lượt giữa nhiều người nói, kịch bản nói, trích dẫn thơ hoặc danh sách gạch đầu dòng.

## VI-STY-C01: `viet-hoa-danh-tu-chung`

- Skill: `style-guide-vi`
- Finding type: `preference`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Viết hoa danh từ chung như "Khách Hàng" hoặc "Sản Phẩm" giữa câu để tạo vẻ trang trọng.
- Rewrite strategy:
  - Viết thường danh từ chung, trừ tên riêng, thuật ngữ pháp lý đã định nghĩa hoặc style thương hiệu.
- Good examples:
  - `clean_rewrite`: Chúng tôi cung cấp giải pháp cho mọi khách hàng.
  - `clean_rewrite`: Sản phẩm này đi kèm dịch vụ bảo hành.
- Exceptions:
  - Tên thương hiệu, nhãn UI, thuật ngữ đã định nghĩa trong hợp đồng hoặc style guide yêu cầu.

## VI-STY-F01: `heading-qua-day`

- Skill: `style-guide-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Dùng nhiều heading cho các phần chỉ có một câu ngắn, làm cấu trúc tài liệu bị vụn.
- Rewrite strategy:
  - Gộp các mục cùng chủ đề thành đoạn hoặc danh sách; giữ heading khi nó giúp điều hướng tài liệu dài.
- Good examples:
  - `clean_rewrite`: Trang tải nhanh; dữ liệu được mã hóa.
  - `clean_rewrite`: 1. Nhập email. 2. Nhập mật khẩu.
- Exceptions:
  - Reference tra cứu nhanh, FAQ, UI copy inventory hoặc cấu trúc do hệ thống sinh.

## VI-STY-F02: `in-dam-co-hoc`

- Skill: `style-guide-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Nhiều bullet mở bằng nhãn in đậm và dấu hai chấm dù nội dung có thể viết thành câu hoặc bảng.
- Rewrite strategy:
  - Giữ nhãn khi người đọc cần quét; nếu không, viết bullet trực tiếp hoặc dùng bảng.
- Good examples:
  - `clean_rewrite`: - Trang tải nhanh. - Dữ liệu được mã hóa.
  - `clean_rewrite`: 1. Mở file. 2. Chọn Lưu.
- Exceptions:
  - Glossary, danh sách thuộc tính, changelog hoặc nội dung cần quét nhanh theo nhãn.

## VI-STY-F03: `lam-dung-emoji-dau-dong`

- Skill: `style-guide-vi`
- Finding type: `heuristic`
- Scope / aggregation: `document` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Gắn lặp lại emoji trang trí vào đầu nhiều tiêu đề hoặc mục gạch đầu dòng trong bài viết thông thường.
- Rewrite strategy:
  - Gọt emoji trang trí thừa ở đầu mục; chỉ giữ ký hiệu trạng thái khi bảng tin hoặc checklist quy ước dùng chúng để phân biệt kết quả.
- Good examples:
  - `clean_rewrite`: - Tăng tốc độ xử lý hóa đơn. - Tự động đối chiếu số liệu. - Giảm sai sót khi nhập tay.
    - Reason: Danh sách sạch, giữ nguyên thông tin mà không gắn emoji trang trí.
  - `no_change`: 1. Kiểm tra cấu hình mạng. 2. Khởi động lại dịch vụ.
    - Reason: Danh sách hướng dẫn chuẩn không dùng emoji trang trí.
- Exceptions:
  - Checklist trạng thái đạt/chưa đạt có quy ước ký hiệu rõ ràng hoặc bài quảng bá ngắn do tác giả yêu cầu giữ emoji.

## VI-STY-F04: `lam-dung-dau-gach-ngang-dai`

- Skill: `style-guide-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Chèn dày đặc dấu gạch ngang dài (—) trong cùng một đoạn văn xuôi để ngắt ý liên tiếp.
- Rewrite strategy:
  - Thay bớt các cặp gạch ngang chêm bằng dấu phẩy, ngoặc đơn hoặc tách thành câu riêng; giữ dấu gạch ngang ở chỗ thật sự cần nhấn hoặc phân lượt thoại.
- Good examples:
  - `clean_rewrite`: Bản cập nhật phát hành sáng thứ Hai rút ngắn thời gian xuất tệp xuống còn 12 giây, khắc phục điểm nghẽn trước đây.
    - Reason: Diễn đạt lại mạch câu tự nhiên không cần nhiều đoạn chêm.
  - `no_change`: Quầy nhận sách mở từ 09:00–11:30 thứ Bảy — sớm hơn tuần trước nửa tiếng.
    - Reason: Chỉ dùng một dấu gạch ngang ngắt ý và một dấu gạch nối khoảng giờ.
- Exceptions:
  - Lượt thoại đầu dòng, khoảng số hoặc thời gian, bảng chú giải dùng dấu gạch ngang phân cách và đoạn chỉ có một đến hai dấu chêm có chủ đích.

## VI-STY-N01: `don-vi-khong-co-khoang-trang`

- Skill: `style-guide-vi`
- Finding type: `preference`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Số và ký hiệu đơn vị viết liền trong văn bản khi style dự án yêu cầu một khoảng trắng.
- Rewrite strategy:
  - Theo style guide; mặc định thêm một khoảng trắng giữa số và đơn vị trong văn bản.
- Good examples:
  - `clean_rewrite`: Tệp có dung lượng 5 GB.
  - `clean_rewrite`: Mẫu được giữ ở 4 °C.
- Exceptions:
  - Nhãn UI thiếu chỗ, quy ước ngành, code, identifier hoặc style guide yêu cầu viết liền.

## VI-STY-N02: `phan-tram-khong-nhat-quan`

- Skill: `style-guide-vi`
- Finding type: `preference`
- Scope / aggregation: `document` / `consistency`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Trộn dạng phần trăm có và không có khoảng trắng trong cùng tài liệu.
- Rewrite strategy:
  - Chọn dạng theo style guide và áp cho văn bản thường, không sửa dữ liệu hoặc code.
- Good examples:
  - `clean_rewrite`: Tỷ lệ A là 15%, còn tỷ lệ B là 20%.
  - `clean_rewrite`: Chiết khấu 5% được dùng ở cả bảng và phần mô tả.
- Exceptions:
  - Trích dẫn, dữ liệu nhập, locale khác nhau hoặc style từng sản phẩm có chủ đích.

## VI-STY-N03: `ngay-thang-mo-ho`

- Skill: `style-guide-vi`
- Finding type: `warning`
- Scope / aggregation: `token` / `single`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Ngày viết dạng số ngắn có thể bị hiểu theo thứ tự ngày-tháng hoặc tháng-ngày.
- Rewrite strategy:
  - Dùng tên tháng, ISO 8601 hoặc nêu locale theo style guide.
- Good examples:
  - `clean_rewrite`: Hạn chót là ngày 7 tháng 8 năm 2026.
    - Context: Tài liệu dùng thứ tự ngày/tháng/năm.
  - `needs_author_decision`: Cần xác nhận “26” thuộc thế kỷ nào trước khi đổi định dạng ngày.
- Exceptions:
  - Tài liệu nội bộ có locale đã công bố, dữ liệu máy hoặc biểu mẫu bắt buộc.

## VI-STY-P01: `xung-ho-khong-nhat-quan`

- Skill: `style-guide-vi`
- Finding type: `warning`
- Scope / aggregation: `document` / `consistency`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `high`
- Tóm tắt: Trộn nhiều cách gọi độc giả hoặc người viết mà chưa có lý do chức năng.
- Rewrite strategy:
  - Xác định quan hệ với độc giả rồi lập bảng cách gọi; giữ thuật ngữ phân tích khi nó có chức năng riêng.
- Good examples:
  - `clean_rewrite`: Bạn chọn gói rồi xác nhận địa chỉ.
    - Context: Style guide quy định gọi độc giả là “bạn”.
  - `needs_author_decision`: Cần xác nhận “chúng ta” có bao gồm người đọc hay chỉ phía “chúng tôi” trước khi sửa câu.
  - `no_change`: Bạn có thể mời người dùng mới vào workspace.
    - Reason: Bạn gọi độc giả, còn người dùng là đối tượng được nói tới.
- Exceptions:
  - Khi "người dùng" hoặc "khách hàng" là đối tượng phân tích còn "bạn" là lời gọi trực tiếp, hoặc trích dẫn nhiều người nói. Không suy ra thiếu nhất quán chỉ vì hai cụm cùng xuất hiện.

## VI-STY-P02: `chung-ta-ep-dong-thuan`

- Skill: `style-guide-vi`
- Finding type: `warning`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Dùng "chúng ta đều" để trình bày một nhận định như thể người đọc đã đồng ý.
- Rewrite strategy:
  - Nêu nhận định và căn cứ trực tiếp; chỉ dùng "chúng ta" khi nhóm bao gồm người đọc thật sự rõ.
- Good examples:
  - `clean_rewrite`: AI sẽ thay đổi mọi ngành.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Quy trình này rất đơn giản.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Lời nói trong nhóm đã có đồng thuận hoặc hoạt động hướng dẫn thật sự cùng làm.

## VI-STY-T01: `login-dang-nhap-lan-lon`

- Skill: `style-guide-vi`
- Finding type: `warning`
- Scope / aggregation: `document` / `consistency`
- Severity / confidence: `low` / `medium`
- False-positive risk: `high`
- Tóm tắt: Trộn "login", "log in" và "đăng nhập" cho cùng một thao tác trong nội dung người dùng.
- Rewrite strategy:
  - Theo glossary hoặc nhãn UI; không đổi tên API, command hay identifier.
- Good examples:
  - `clean_rewrite`: Chọn Đăng nhập, sau đó đăng nhập bằng email.
    - Context: Style guide quy định nhãn UI là “Đăng nhập”.
  - `clean_rewrite`: Nếu đăng nhập lỗi, hãy mở lại trang Đăng nhập.
    - Context: Style guide quy định dùng “đăng nhập” trong nội dung người dùng.
- Exceptions:
  - Khi phân biệt nhãn UI, endpoint, sự kiện analytics hoặc trích dẫn nguyên văn.

## VI-STY-T02: `viet-tat-chua-giai-thich`

- Skill: `style-guide-vi`
- Finding type: `warning`
- Scope / aggregation: `document` / `single`
- Severity / confidence: `low` / `low`
- False-positive risk: `high`
- Tóm tắt: Từ viết tắt in hoa xuất hiện trong nội dung phổ thông mà có thể chưa được giải thích.
- Rewrite strategy:
  - Giải thích ở lần đầu theo glossary; bỏ qua tên sản phẩm, đơn vị và từ viết tắt phổ biến với độc giả.
- Good examples:
  - `clean_rewrite`: Thỏa thuận mức dịch vụ (SLA) sẽ được rà trong cuộc họp.
    - Context: Glossary định nghĩa SLA là “thỏa thuận mức dịch vụ”.
  - `clean_rewrite`: Mục tiêu thời gian khôi phục (RTO) được dùng để quyết định phương án khôi phục.
    - Context: Glossary định nghĩa RTO là “mục tiêu thời gian khôi phục”.
  - `no_change`: Thỏa thuận mức dịch vụ (SLA) được nêu ở đầu. SLA vẫn được rà trong cuộc họp.
    - Reason: Lần xuất hiện sau đã có định nghĩa trước đó trong cùng tài liệu.
- Exceptions:
  - Từ viết tắt quen thuộc với độc giả, tên sản phẩm, đơn vị, code, bảng glossary, nội dung chuyên gia, hoặc acronym đã được giải thích trước đó trong cùng tài liệu.

## VI-TRA-L01: `mo-khoa-tiem-nang`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dịch sát "unlock potential" thành "mở khóa tiềm năng" khi ý thực là cho phép hoặc cải thiện một khả năng cụ thể.
- Rewrite strategy:
  - Nêu khả năng, đối tượng và tác động cụ thể đã có trong bản gốc.
- Good examples:
  - `clean_rewrite`: Công cụ giúp tìm xu hướng trong dữ liệu bán hàng.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Khóa học phát triển năng lực lãnh đạo qua bài tập giao việc và phản hồi.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Slogan đã duyệt hoặc ngữ cảnh cố ý dùng ẩn dụ về khóa.

## VI-TRA-L02: `dieu-huong-su-phuc-tap`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dịch "navigate complexity" thành "điều hướng sự phức tạp" thay vì nêu công việc cần xử lý.
- Rewrite strategy:
  - Thay bằng xử lý, theo dõi, lựa chọn hoặc đáp ứng tùy hành động gốc.
- Good examples:
  - `clean_rewrite`: Nền tảng giúp doanh nghiệp theo dõi các yêu cầu tuân thủ.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Hướng dẫn giải thích cách khai và nộp thuế hộ kinh doanh.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Văn cảnh nói thật về điều hướng trong không gian hoặc giao diện.

## VI-TRA-L03: `tac-dong-co-y-nghia`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dịch "meaningful impact" thành "tác động có ý nghĩa" mà không nêu tác động cụ thể.
- Rewrite strategy:
  - Nêu thay đổi có thể quan sát hoặc giữ mức khái quát nếu bản gốc không có thêm dữ kiện.
- Good examples:
  - `clean_rewrite`: Chương trình hỗ trợ thiết thực bằng cách cấp học bổng cho 35 học sinh trong năm 2025.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Mỗi 200.000 đồng đóng góp tạo hỗ trợ thiết thực bằng cách chi trả một bộ sách.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi đây là thuật ngữ được định nghĩa bằng tiêu chí ở phần trước.

## VI-TRA-L04: `o-cap-do-cot-loi`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `low` / `high`
- False-positive risk: `low`
- Tóm tắt: Dịch "at its core" thành "ở cấp độ cốt lõi" như một lời dẫn tạo vẻ sâu sắc.
- Rewrite strategy:
  - Bỏ lời dẫn hoặc nêu thành phần nền tảng bằng danh từ cụ thể.
- Good examples:
  - `clean_rewrite`: Sản phẩm này là một nền tảng dữ liệu.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Vấn đề chính nằm ở cách hai nhóm trao đổi yêu cầu.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Phân tích kiến trúc có nhiều lớp và "lõi" là một thành phần đã định nghĩa.

## VI-TRA-L05: `tan-dung-moi-ngu-canh`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `phrase` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Dùng "tận dụng" cho mọi trường hợp của "leverage" dù động từ cụ thể tự nhiên hơn.
- Rewrite strategy:
  - Chọn dùng, phân tích, kết hợp, dựa vào hoặc khai thác theo quan hệ thực tế.
- Good examples:
  - `clean_rewrite`: Nhóm dùng AI để viết báo cáo.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Ứng dụng dùng nền tảng để gửi thông báo.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi nghĩa thực là khai thác lợi thế hoặc nguồn lực sẵn có.

## VI-TRA-L06: `trai-nghiem-lien-mach`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Dịch "seamless experience" thành "trải nghiệm liền mạch" mà không chỉ ra sự gián đoạn được loại bỏ.
- Rewrite strategy:
  - Mô tả bước chuyển, thời gian chờ hoặc thao tác được bỏ nếu đầu vào có dữ kiện.
- Good examples:
  - `clean_rewrite`: Việc chỉ đăng nhập một lần trên web và di động giúp trải nghiệm không bị gián đoạn.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Bản nháp được giữ khi người dùng đổi thiết bị, nên quá trình làm việc không bị gián đoạn.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi "liền mạch" là thuật ngữ UX đã có tiêu chí hoặc bằng chứng ở phần trước.

## VI-TRA-S01: `thong-qua-viec-day-dac`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `phrase` / `count`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp "thông qua việc" để dịch cấu trúc "by + V-ing" thay vì dùng động từ trực tiếp.
- Rewrite strategy:
  - Đưa hành động sau "việc" thành động từ chính hoặc mệnh đề chỉ cách thức.
- Good examples:
  - `clean_rewrite`: Hệ thống tự kiểm tra dữ liệu để giảm lỗi.
  - `clean_rewrite`: Nhóm dùng mẫu có sẵn để tiết kiệm thời gian.
- Exceptions:
  - Khi cần nhấn mạnh cơ chế và cấu trúc không bị lặp trong đoạn.

## VI-TRA-S02: `thuc-hien-viec`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dùng động từ nhẹ "thực hiện việc" hoặc "tiến hành thực hiện" trước một hành động rõ.
- Rewrite strategy:
  - Biến danh từ chỉ hành động thành động từ chính, giữ chủ thể và thời gian.
- Good examples:
  - `clean_rewrite`: Nhóm đánh giá hồ sơ vào thứ Hai.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Kỹ thuật viên kiểm tra máy.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi "việc" là một đối tượng pháp lý đã được định nghĩa và cần tham chiếu nhất quán.

## VI-TRA-S03: `bi-dong-che-tac-nhan`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `sentence` / `count`
- Severity / confidence: `medium` / `low`
- False-positive risk: `high`
- Tóm tắt: Dùng "được ... bởi" theo tiếng Anh khi tác nhân đã rõ và cần chịu trách nhiệm.
- Rewrite strategy:
  - Đưa tác nhân lên làm chủ ngữ nếu trách nhiệm hoặc hành động là thông tin chính.
- Good examples:
  - `clean_rewrite`: Giám đốc phê duyệt báo cáo vào sáng nay.
  - `clean_rewrite`: Nhóm vận hành phát hiện lỗi trong ca đêm.
- Exceptions:
  - Khi tác nhân không biết, không quan trọng, cần giấu hợp lý hoặc phương pháp khoa học ưu tiên đối tượng.

## VI-TRA-S04: `dua-ra-su-ho-tro`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `medium` / `high`
- False-positive risk: `low`
- Tóm tắt: Dùng "đưa ra/cung cấp sự hỗ trợ" thay cho động từ "hỗ trợ" trong câu thông thường.
- Rewrite strategy:
  - Dùng "hỗ trợ" làm động từ và giữ rõ người hỗ trợ, đối tượng, phạm vi.
- Good examples:
  - `clean_rewrite`: Nhóm sẽ hỗ trợ khách hàng mới.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
  - `clean_rewrite`: Bộ phận IT hỗ trợ trong giờ làm việc.
    - Reason: Giữ các dữ kiện đã có và chỉ sửa cấu trúc mục tiêu.
- Exceptions:
  - Khi "gói hỗ trợ" hoặc "sự hỗ trợ" là danh mục, quyền lợi hay đối tượng đang được phân tích.

## VI-TRA-S05: `cum-hanh-chinh-day-dac`

- Skill: `translationese-cleaner-vi`
- Finding type: `warning`
- Scope / aggregation: `sentence` / `count`
- Severity / confidence: `medium` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Một câu chồng nhiều lớp diễn đạt hành chính thay cho các động từ trực tiếp.
- Rewrite strategy:
  - Nêu chủ thể và dùng động từ chính như "rà soát", "đánh giá" hoặc "kiểm tra"; đổi "nhằm mục đích" thành "để" khi nghĩa không đổi.
- Good examples:
  - `clean_rewrite`: Nhóm rà soát và đánh giá hệ thống.
  - `clean_rewrite`: Nhóm đánh giá rồi kiểm tra hệ thống.
- Exceptions:
  - Văn bản pháp lý cần giữ nguyên tên thủ tục hoặc trích dẫn biểu mẫu chính thức.

## VI-TRA-S06: `mot-cach-tinh-tu-day-dac`

- Skill: `translationese-cleaner-vi`
- Finding type: `heuristic`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp cụm trạng ngữ dịch sát “một cách + tính từ” nhiều lần trong cùng đoạn.
- Rewrite strategy:
  - Đổi thành tính từ, phó từ trực tiếp hoặc động từ cụ thể; giữ nguyên nếu cần tách rạch ròi cách thức ở điểm nhấn chính.
- Good examples:
  - `clean_rewrite`: Công cụ xử lý chứng từ nhanh và đối chiếu công nợ chính xác.
    - Reason: Giữ nguyên dữ kiện và lược bỏ khuôn dịch sát “một cách + tính từ”.
  - `no_change`: Hợp đồng quy định hai bên phải phản hồi một cách rõ ràng trước thứ Sáu.
    - Reason: Chỉ xuất hiện một lần ở vị trí cần nhấn mạnh cách thức, không kích hoạt theo mật độ.
- Exceptions:
  - Khi cần phân biệt rõ cách thức thực hiện ở vị trí trọng tâm và không lặp trong đoạn.

## VI-TRA-S07: `du-tu-noi-rang`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `paragraph` / `density`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp từ nối “rằng” theo mệnh đề “that” tiếng Anh trong cùng đoạn khi lược đi vẫn rõ nghĩa.
- Rewrite strategy:
  - Bỏ “rằng” hoặc chuyển sang dấu hai chấm/ngắt câu khi ranh giới mệnh đề đã rõ.
- Good examples:
  - `clean_rewrite`: Báo cáo quý 3 cho thấy tỷ lệ lỗi giảm mạnh, đồng thời nhóm vận hành nhận thấy thời gian phản hồi cũng rút ngắn.
    - Reason: Giữ đủ dữ kiện báo cáo quý 3, tỷ lệ lỗi và thời gian phản hồi với nhịp câu Việt tự nhiên.
  - `no_change`: Ban kiểm tra nhấn mạnh rằng quy định này có hiệu lực từ ngày 1 tháng 12.
    - Reason: Dùng một lần ở mệnh đề trọng tâm nên không cần coi là lặp dịch máy.
- Exceptions:
  - Khi “rằng” giúp tách ranh giới hai mệnh đề dài dễ nhập nhằng hoặc mang sắc thái nhấn mạnh trang trọng.

## VI-TRA-S08: `chu-ngu-vo-tri-cho-phep`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `sentence` / `count`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lặp cấu trúc chủ ngữ vô tri + “cho phép” dịch từ “allows/enables users to”.
- Rewrite strategy:
  - Đưa người làm lên làm chủ ngữ hoặc dùng “giúp / để” khi ý thật không phải là cấp quyền.
- Good examples:
  - `clean_rewrite`: Bạn có thể xuất báo cáo CSV bằng tính năng này và lọc đơn hàng theo ngày giao trên giao diện mới.
    - Reason: Đưa người dùng làm chủ thể hành động, bỏ cấu trúc chủ ngữ vô tri lặp lại.
  - `no_change`: Hệ thống này cho phép người dùng xuất báo cáo sau khi được quản trị viên cấp quyền.
    - Reason: Xuất hiện một lần và mang đúng nghĩa cấp phép kỹ thuật.
- Exceptions:
  - Khi chủ thể thật sự nắm quyền cấp phép kỹ thuật (phân quyền, giới hạn truy cập, quy định bảo mật).

## VI-TRA-S09: `mot-su-danh-tu-truu-tuong`

- Skill: `translationese-cleaner-vi`
- Finding type: `preference`
- Scope / aggregation: `phrase` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `low`
- Tóm tắt: Dịch mạo từ "a/an + abstract noun" thành "một sự + danh từ trừu tượng" thay vì dùng động từ hoặc tính từ trực tiếp.
- Rewrite strategy:
  - Đổi thành động từ hoặc tính từ chính như "cải thiện rõ", "tăng", "giảm", giữ nguyên mức định lượng đã có.
- Good examples:
  - `clean_rewrite`: Bản vá lần này cải thiện đáng kể thời gian khởi động ứng dụng.
    - Reason: Dùng động từ trực tiếp và giữ nguyên đánh giá "đáng kể" có sẵn.
  - `no_change`: Một sự cố mất điện lúc 14:00 khiến hai máy chủ khởi động lại.
    - Reason: "Một sự cố" đếm đúng một biến cố đơn lẻ, không phải danh hóa trừu tượng.
- Exceptions:
  - Khi cần đếm hoặc tách rạch ròi một sự kiện, sự cố hay thay đổi đơn lẻ so với các biến cố khác.

## VI-TRA-S10: `chuoi-so-huu-cua-long-nhau`

- Skill: `translationese-cleaner-vi`
- Finding type: `heuristic`
- Scope / aggregation: `sentence` / `single`
- Severity / confidence: `low` / `medium`
- False-positive risk: `medium`
- Tóm tắt: Lồng hai lớp quan hệ sở hữu "của ... của ..." quá sát nhau theo trật tự genitive tiếng Anh.
- Rewrite strategy:
  - Đảo thành khung Đề–Thuyết ("Ở ...", "Trên ...") hoặc ghép cụm định danh ngắn tự nhiên mà không tự thêm chủ thể.
- Good examples:
  - `clean_rewrite`: Trong hệ thống kế toán, việc tối ưu truy vấn ở mô-đun báo cáo giúp giảm tải máy chủ.
    - Reason: Tách phạm vi sang đầu câu theo cấu trúc Đề–Thuyết tự nhiên.
  - `no_change`: Kết quả của tháng 3 tốt hơn dự kiến của năm ngoái.
    - Reason: Hai cụm "của" nằm ở hai vế so sánh độc lập chứ không lồng nhau.
- Exceptions:
  - Tên cơ quan, học hàm, chức danh hoặc trích dẫn điều khoản pháp lý bắt buộc giữ nguyên tầng cấp chính thức.

Tổng cộng: **63 pattern**.
