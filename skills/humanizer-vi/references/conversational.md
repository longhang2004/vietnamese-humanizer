# Văn viết gần gũi, chat và kịch bản nói

Chỉ chuyển kênh khi người dùng yêu cầu. Dùng [register](registers.md) cùng [quy tắc bảo toàn](preservation-rules.md).

## Ba nhu cầu khác nhau

| Kênh | Điều cần ưu tiên | Tránh |
| --- | --- | --- |
| Văn viết gần gũi | Câu rõ, từ quen thuộc với độc giả, đoạn dễ theo | Tự thêm tiếng lóng hoặc câu cụt |
| Chat | Trả đúng lượt trước, hành động tiếp theo rõ, xưng hô phù hợp | Lặp lại toàn bộ lời khách, thêm nhiều câu đồng cảm công thức |
| Kịch bản nói | Người nghe theo được sau một lần nghe, chỗ ngắt hợp ý | Dùng tham chiếu như "xem ở trên" nếu người nghe không thấy văn bản |

Kịch bản nói trong skill này là biên tập văn bản để đọc thành tiếng. Không sửa âm thanh, tự thêm ngập ngừng, hoặc biến bản chép lời thành lời kể mới.

## Quan hệ trước tiểu từ

Đọc vai người gửi, người nhận, mức thân quen và cách xưng hô đã có. Vai ngang hàng không tự quyết định "mình–bạn"; cấp dưới không tự quyết định "em–anh". Nếu người dùng đã chọn cặp xưng hô, áp dụng nhất quán ngoài trích dẫn.

Ví dụ do dự án tự viết, cùng một việc:

- Email chuyên nghiệp, xưng tôi–anh: "Nhờ anh gửi lại tệp trước 15:00 để tôi kịp tổng hợp báo cáo."
- Chat với đồng nghiệp đã thống nhất mình–bạn: "Bạn gửi lại tệp trước 15:00 giúp mình nhé, để mình kịp tổng hợp báo cáo."

Không đổi "trước 15:00" thành "khoảng 15:00". Chỉ thêm "nhé" khi quan hệ và giọng được chọn cho phép; nó không phải điều kiện bắt buộc của chat.

## Biên tập lượt đáp

Nếu có lịch sử hội thoại, phân biệt việc đã trả lời với việc còn cần trả lời. Có thể bỏ phần nhắc lại máy móc nhưng phải giữ xác nhận có chức năng giao tiếp, câu hỏi chưa được giải đáp và điều kiện xử lý.

Nếu không có lượt trước, đừng bịa lỗi của khách, cảm xúc của họ hay việc nhân viên đã làm. Không thêm lời xin lỗi nhận trách nhiệm hoặc hứa hoàn tiền khi input chưa có.

### Hội thoại CSKH ngắn theo lượt

- **Xác nhận đúng lượt vừa hỏi trong câu đầu:** tránh mở đầu bằng đoạn đồng cảm mẫu dài dòng (*"Chúng tôi vô cùng thấu hiểu sự bất tiện..."*, *"Sự hài lòng của quý khách luôn là ưu tiên hàng đầu của chúng tôi"* — `VI-HUM-D08`). Một câu ghi nhận ngắn rồi đi ngay vào trạng thái kiểm tra là đủ tôn trọng người chờ.
- **Nêu bước tiếp theo gắn với điều kiện/mốc đã biết:** giữ nguyên xưng hô mà đội ngũ đang dùng (`anh/chị – em` hoặc `bạn – mình` hoặc `quý khách – chúng tôi`). Nếu bản gốc chưa có mốc thời gian xử lý hay thẩm quyền hoàn tiền/đổi trả, chuyển `needs_author_decision` hoặc `review_comment`, không tự điền `"trong 24 giờ"` hay `"sẽ hoàn tiền ngay"`.

Ví dụ CSKH ngắn:
- **Gọt sáo ngữ đồng cảm (`clean_rewrite`):** Input `"Chào bạn, chúng tôi vô cùng thấu hiểu sự bất tiện bạn đang gặp phải và thành thật xin lỗi vì những trải nghiệm chưa trọn vẹn. Bộ phận kỹ thuật đã mở lại đơn #4821 để kiểm tra trong chiều nay. Sự hài lòng của quý khách luôn là ưu tiên hàng đầu của chúng tôi."` → Gợi ý: `"Chào bạn, bộ phận kỹ thuật đã mở lại đơn #4821 để kiểm tra trong chiều nay. Mong bạn thông cảm vì sự bất tiện này."`
- **Giữ nguyên (`no_change`):** `"Chào anh, em đã kiểm tra đơn #4821: bên vận chuyển hẹn giao lại trước 17:00 hôm nay. Nếu sau 17:00 anh chưa nhận được, anh nhắn lại mã đơn giúp em nha."` (Ngắn, đúng lượt, giữ mốc 17:00 và tiểu từ `nha` phù hợp chat).

## Kịch bản để nghe và các dạng văn nói

Ưu tiên mỗi nhịp một ý dễ giữ trong trí nhớ. Có thể tách câu chứa nhiều mệnh đề; giữ các điều kiện gắn với đúng hành động. Giữ số và đơn vị chính xác; viết bằng chữ khi hữu ích cho việc đọc và không đổi giá trị. Giữ code, đường dẫn và trích dẫn nguyên văn; khi không thể đọc rõ, góp ý về cách trình bày thay vì sửa identifier.

Đọc thành tiếng để tìm chỗ phải lấy hơi giữa một cụm ý. Nhịp rõ không đòi hỏi xóa mọi câu dài hay thêm "ờ", "ừm", "kiểu như". Nếu kịch bản có chất hài hước hoặc châm biếm, xem thêm [văn cợt nhả và trào phúng](humor-and-satire.md).

### 1. Lời thoại phim và tiểu phẩm

- **Tỉnh lược theo tình huống:** Nhân vật nhìn cùng một đồ vật hoặc bối cảnh nên thường lược chủ ngữ/tân ngữ (`"Cất cái này đi"` hoặc `"Chờ chút, xong ngay"` thay vì *"Anh hãy tiến hành cất tài liệu này đi"*).
- **Bắt từ khóa lượt trước (lexical echoing):** Câu đáp tự nhiên hay lặp một chữ của câu hỏi vừa dứt để đẩy cảm xúc hoặc phản bác (`"Ký gì mà ký, đọc chưa hết mà."` thay vì *"Tôi không đồng ý ký vì chưa hoàn tất việc đọc"*).
- **Tiểu từ tình thái định vị quan hệ và thái độ:** `đâu`, `đấy`, `chứ`, `cơ mà`, `hả`, `thôi`, `nha`, `nghen` tạo sắc thái nghi ngờ, dỗi, rủ rê hoặc cản lại. Không xóa các tiểu từ này để "cho gọn" và không chuẩn hóa phương ngữ của nhân vật sang giọng văn viết.

### 2. Vlog và lời dẫn trước ống kính

- **Mở thẳng vào cảnh và từ chỉ xuất:** Dùng các từ gắn với không gian trước mặt (`đây`, `khúc này`, `vừa nãy`, `bên này`) thay cho khung mở bài viết (*"Trong video ngày hôm nay, chúng ta sẽ cùng khám phá..."*).
- **Nhịp bồi cuối câu (afterthought):** Người nói thật hay chốt ý chính trước rồi thêm một vế làm rõ ngắn phía sau (`"Quán này đóng lúc 22:00, mà bếp nghỉ từ 21:30 lận."`). Không ép gộp mọi vế về khuôn chủ–vị cổ điển nếu câu vẫn rõ sau một lần nghe.
- **Chuyển ý bằng hành động hoặc mốc quay:** Thay `đồng thời`, `bên cạnh đó`, `nhìn chung` bằng động tác/cảnh kế tiếp đã có trong đề bài (`"Giờ mình mở hộp thử xem bên trong có gì."`).

### 3. Video kiến thức và explainer

- **Mở từ điểm nghẽn thật, rồi mới đặt cơ chế:** Đặt khung Đề – Thuyết gọn trong 1–2 mệnh đề; tránh nhồi ba bốn cụm quan hệ bổ nghĩa vào trước động từ chính khiến người nghe quên mất chủ thể.
- **Neo thính giác thay cho tham chiếu mắt đọc:** Đổi các cụm văn bản viết như `"như bảng trên"`, `"chi tiết bên dưới"` thành cách chỉ dẫn bằng lời nói hoặc gợi tác giả chọn nơi đặt minh họa trên màn hình, mà không tự bịa số liệu mới.
- **Giữ nguyên ranh giới chứng cứ khi nói tự nhiên:** Chuyển ngôn ngữ học thuật nặng thành câu nói dễ hiểu nhưng vẫn giữ `ước tính`, `trong thử nghiệm`, `theo khảo sát` để lời dẫn không biến giả thuyết thành chân lý.

## Khi cần tác giả quyết định

Chọn `needs_author_decision` nếu yêu cầu chuyển xưng hô có nhiều cách hiểu làm đổi quan hệ, lịch sử hội thoại thiếu phần quyết định nội dung, hoặc đổi kênh đòi hỏi thông tin chưa được cung cấp. Nếu chỉ thiếu sở thích nhỏ, giữ giọng gốc và sửa ít.
