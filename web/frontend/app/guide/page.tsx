import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLayout } from "../../components/ReadingLayout";
import { InstallCommand } from "../../components/InstallCommand";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Hướng dẫn sử dụng",
  description:
    "Cách bắt bài câu sáo trên web, cho chatbot đủ ngữ cảnh để khỏi đoán mò, và cài vào AI agent hay CI.",
  alternates: { canonical: "/guide" },
};

export default function GuidePage() {
  return (
    <ReadingLayout
      title="Từ bản nháp nhựa nhựa tới bản đọc trôi tai"
      introduction="Chọn đúng nhóm soi, dặn chatbot đúng chỗ cần giữ và biết lúc nào nên nghe — lúc nào nên kệ gợi ý."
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
            Mở <Link href="/check">trình soát</Link> rồi dán đoạn cần xem. Lười
            gõ thì bấm thử mấy đoạn mẫu có sẵn, kể cả mẫu bài mạng xã hội dính
            đủ khuôn AI.
          </li>
          <li>
            Chọn nhóm muốn rà. Bộ này chạy 63 quy tắc về ngữ pháp, câu dịch sát
            tiếng Anh, cách viết nhất quán và các bệnh khuôn mẫu hay gặp trên
            mạng (ngắt mỗi câu một dòng kiểu broetry, emoji đầu dòng trang trí,
            gạch ngang dài xếp lớp, sáo ngữ “chữa lành” hay mở/kết bài câu tương
            tác).
          </li>
          <li>
            Bấm “Soát văn phong”. Mỗi chỗ bị réo tên đều ghi rõ dòng, lý do và
            gợi ý.
          </li>
          <li>
            Đọc lại cả đoạn trước khi sửa — nhiều câu nghe rời hơi gượng nhưng
            đặt vào đúng mạch lại ổn.
          </li>
        </ol>
        <Link href="/check" className="button-primary">
          Soát văn bản
        </Link>
      </section>
      <section id="chatbot">
        <h2>Dùng trong chatbot</h2>
        <p>
          Vào <Link href="/start">Dùng trong chatbot</Link> rồi chọn món bạn hay
          xài. Claude (kể cả gói Free) và Gemini có mục Skills đều nạp thẳng
          được gói ZIP.
        </p>
        <p>
          Nếu dùng ChatGPT hoặc tài khoản Gemini chưa mở mục Skills, bạn tạo một
          Project hay Gem, dán yêu cầu mẫu vào phần hướng dẫn rồi đính kèm tệp{" "}
          <code>huong-dan-tieng-viet.md</code> cho nó nhớ lâu. Lúc gửi bài, điền
          thêm hai mục tùy chọn <em>Thuật ngữ / quy ước cần giữ nguyên</em> và{" "}
          <em>Đoạn mẫu giọng viết</em> để chatbot khỏi sáng tác thêm dữ kiện hay
          tẩy trắng giọng của bạn.
        </p>
      </section>
      <section id="context">
        <h2>Nói rõ bạn đang viết cho ai</h2>
        <p>
          AI rất hay tự bịa giọng thân mật hoặc giọng thông cáo nếu bạn không
          nói trước người đọc là ai và chỗ nào cấm đụng vào.
        </p>
        <div className="prose-note">
          <p>
            “Sửa nhẹ email này để gửi đồng nghiệp. Giữ cách xưng hô mình–bạn,
            thời hạn và trạng thái mấy việc chưa được duyệt. Có thể gộp câu cho
            gọn. Trả đúng cái email đã sửa, khỏi mở bài dài dòng.”
          </p>
        </div>
        <p>
          Chọn loại bài cho đúng mục đích — từ viết phổ thông, việc công sở, kỹ
          thuật tới hành chính, mạng xã hội hay bán hàng — rồi chốt riêng kênh,
          mức trang trọng, cách xưng hô và độ sâu can thiệp.
        </p>
        <p>
          Với giấy tờ theo mẫu cơ quan, đưa kèm mẫu nếu có. Với bài bán hàng,
          ghi rõ giá, điều kiện và những điểm đã kiểm chứng kẻo AI tự thổi
          phồng.
        </p>
      </section>
      <section id="review">
        <h2>Đọc sao cho khỏi bị máy dắt mũi</h2>
        <ul>
          <li>
            <strong>Lỗi cần sửa.</strong> Thường là chính tả, dấu câu hoặc lỗi
            định dạng rõ rành rành — nên sửa.
          </li>
          <li>
            <strong>Cần xem lại.</strong> Đọc cả câu trước lẫn câu sau rồi hãy
            chốt.
          </li>
          <li>
            <strong>Lựa chọn cách viết.</strong> Tùy giọng và gu người đọc;
            không nhất thiết cái gì cũng gọt.
          </li>
          <li>
            <strong>Tín hiệu tham khảo.</strong> Coi như đèn nháy nhắc bạn liếc
            lại xem chỗ đó có bị lặp khuôn không.
          </li>
        </ul>
        <p>
          Khi bật viết lại bằng AI, kết quả có thể là bản sửa, bản giữ nguyên,
          nhận xét đòi kiểm chứng hoặc câu hỏi ngược lại cho bạn. Lúc nào cũng
          rà lại con số, điều kiện, chữ “không / chưa” và mức chắc chắn trước
          khi đem đi đăng.
        </p>
        <p>
          Kết quả trống chỉ có nghĩa mấy quy tắc đang bật chưa bắt được gì,
          không đồng nghĩa văn bản tự động hoàn hảo.
        </p>
      </section>
      <section id="agent">
        <h2>Cài cho AI agent và CI</h2>
        <p>
          Chạy lệnh <code>npx skills</code> bên dưới trong thư mục dự án, hoặc
          kéo thẳng trên Claude Code qua Marketplace bằng{" "}
          <code>/plugin marketplace add longhang2004/vietnamese-humanizer</code>
          . Khi nhờ agent biên tập, nhắc đúng tên skill cần dùng.
        </p>
        <InstallCommand />
        <p>
          Muốn bắt lỗi tiếng Việt tự động mỗi lần commit hoặc mở PR, cài gói{" "}
          <code>pip install vietnamese-writing-skills</code> rồi xem cách gắn{" "}
          <code>.viet-writing.yml</code>, pre-commit hook với GitHub Action
          trong{" "}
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
          Tò mò xem máy sửa khác thế nào? Ghé{" "}
          <Link href="/examples">12 cặp ví dụ đối chiếu</Link>.
        </p>
      </section>
    </ReadingLayout>
  );
}
