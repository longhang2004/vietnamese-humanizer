import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLayout } from "../../components/ReadingLayout";
import { InstallCommand } from "../../components/InstallCommand";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Hướng dẫn sử dụng",
  description:
    "Cách soát câu tiếng Việt trên web, đưa ngữ cảnh cho chatbot đỡ đoán mò, và cài vào AI agent hay CI.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  return (
    <ReadingLayout
      title="Từ bản nháp sượng sượng tới câu chữ bình thường"
      introduction="Cách chọn nhóm kiểm tra, dặn chatbot đúng chỗ cần giữ và biết khi nào nên bỏ qua gợi ý của máy."
      contentsLabel="Mục lục hướng dẫn"
      contents={[
        { href: "#on-web", label: "Soát trên web" },
        { href: "#chatbot", label: "Dùng trong chatbot" },
        { href: "#context", label: "Thêm ngữ cảnh" },
        { href: "#review", label: "Đọc gợi ý" },
        { href: "#agent", label: "Cài cho AI agent & CI" },
      ]}
    >
      <section id="on-web">
        <h2>Soát văn bản trên web</h2>
        <ol>
          <li>
            Mở <Link href="/check">trình soát</Link> rồi dán đoạn cần xem. Nếu
            chưa có bài sẵn, bấm thử mấy đoạn mẫu có sẵn, kể cả mẫu bài mạng xã
            hội dính nhiều khuôn AI.
          </li>
          <li>
            Chọn nhóm muốn rà. Hệ thống chạy 63 quy tắc về ngữ pháp, câu dịch
            sát tiếng Anh, tính nhất quán và các khuôn AI hay gặp trên mạng
            (ngắt mỗi câu một dòng kiểu broetry, emoji đầu dòng trang trí, gạch
            ngang dài xếp lớp, sáo ngữ “chữa lành”, mở bài tự hỏi và câu mời
            bình luận rập khuôn).
          </li>
          <li>
            Bấm “Soát văn phong”. Mỗi chỗ bị đánh dấu đều ghi dòng, lý do và gợi
            ý.
          </li>
          <li>
            Đọc cả đoạn trước khi sửa. Có câu đứng riêng trông hơi cấn nhưng đặt
            trong mạch lại hợp lý.
          </li>
        </ol>
        <Link href="/check" className="button-primary">
          Soát văn bản
        </Link>
      </section>
      <section id="chatbot">
        <h2>Dùng trong chatbot</h2>
        <p>
          Vào <Link href="/start">Dùng trong chatbot</Link> rồi chọn công cụ bạn
          hay mở. Claude (kể cả gói Free) và tài khoản Gemini có mục Skills đều
          nạp thẳng được gói ZIP.
        </p>
        <p>
          Với ChatGPT hoặc tài khoản Gemini chưa mở mục Skills, bạn tạo một
          Project hay Gem, dán yêu cầu mẫu vào phần hướng dẫn rồi đính kèm tệp{" "}
          <code>huong-dan-tieng-viet.md</code> để dùng lại nhiều lần. Khi gửi
          bài, tận dụng thêm hai mục tùy chọn{" "}
          <em>Thuật ngữ / quy ước cần giữ nguyên</em> và{" "}
          <em>Đoạn mẫu giọng viết</em> để chatbot giữ đúng tên riêng và nhịp câu
          của bạn.
        </p>
      </section>
      <section id="context">
        <h2>Nói rõ bạn đang viết cho ai</h2>
        <p>
          Nếu không dặn trước người đọc là ai và chỗ nào cần giữ nguyên, chatbot
          rất dễ tự đổi sang giọng thông cáo hoặc giọng thân mật quá đà.
        </p>
        <div className="prose-note">
          <p>
            “Sửa nhẹ email này để gửi đồng nghiệp. Giữ cách xưng hô mình–bạn,
            thời hạn và trạng thái mấy việc chưa được duyệt. Có thể gộp câu cho
            gọn. Chỉ trả lại email đã sửa.”
          </p>
        </div>
        <p>
          Chọn loại bài theo đúng mục đích, từ văn viết phổ thông, việc công sở,
          kỹ thuật tới hành chính, mạng xã hội và marketing. Sau đó chỉnh riêng
          kênh, mức trang trọng, cách xưng hô và độ sâu can thiệp.
        </p>
        <p>
          Với giấy tờ theo mẫu cơ quan, đưa kèm mẫu nếu có. Với bài bán hàng,
          ghi rõ giá, điều kiện và những điểm đã kiểm chứng để máy không tự thổi
          phồng.
        </p>
      </section>
      <section id="review">
        <h2>Đọc từng loại gợi ý</h2>
        <ul>
          <li>
            <strong>Lỗi cần sửa.</strong> Thường là chính tả, dấu câu hoặc lỗi
            định dạng rõ ràng, nên sửa.
          </li>
          <li>
            <strong>Cần xem lại.</strong> Đọc cả câu trước lẫn câu sau rồi quyết
            định.
          </li>
          <li>
            <strong>Lựa chọn cách viết.</strong> Tùy giọng và người đọc, không
            cần cái gì cũng sửa.
          </li>
          <li>
            <strong>Tín hiệu tham khảo.</strong> Nhắc bạn liếc lại xem chỗ đó có
            bị lặp khuôn hay không.
          </li>
        </ul>
        <p>
          Khi dùng phần viết lại bằng AI, kết quả có thể là bản sửa, bản giữ
          nguyên, nhận xét cần kiểm chứng hoặc câu hỏi ngược lại cho bạn. Luôn
          đối chiếu số liệu, điều kiện, chữ phủ định và mức chắc chắn với bản
          gốc trước khi đăng.
        </p>
        <p>
          Kết quả trống chỉ có nghĩa mấy quy tắc đang bật chưa bắt được gì,
          không đồng nghĩa văn bản đã hoàn chỉnh.
        </p>
      </section>
      <section id="agent">
        <h2>Cài cho AI agent và CI</h2>
        <p>
          Chạy lệnh <code>npx skills</code> bên dưới trong thư mục dự án, hoặc
          cài trên Claude Code qua Marketplace bằng lệnh{" "}
          <code>/plugin marketplace add longhang2004/vietnamese-humanizer</code>
          . Khi nhờ agent biên tập, nhắc rõ tên skill bạn muốn dùng.
        </p>
        <InstallCommand />
        <p>
          Nếu muốn kiểm tra tự động mỗi lần commit hoặc mở PR, cài gói{" "}
          <code>pip install vietnamese-writing-skills</code> rồi xem hướng dẫn
          cấu hình <code>.viet-writing.yml</code>, pre-commit hook và GitHub
          Action trong{" "}
          <a
            href={REPOSITORY_URL + "/blob/main/README.md"}
            target="_blank"
            rel="noopener noreferrer"
          >
            README trên GitHub
          </a>
          .
        </p>
        <p>
          Xem thêm <Link href="/examples">12 cặp ví dụ đối chiếu</Link> để tự
          kiểm mức thay đổi trên các bản nháp mẫu.
        </p>
      </section>
    </ReadingLayout>
  );
}
