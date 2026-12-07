import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLayout } from "../../components/ReadingLayout";
import {
  FootnoteList,
  FootnoteRef,
  type FootnoteEntry,
} from "../../components/ui/Footnotes";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Về dự án",
  description:
    "Bên trong Vietnamese Writing Skills có gì, nguồn quy tắc lấy từ đâu, và những giới hạn hiện tại.",
  alternates: { canonical: "/about" },
};

const ABOUT_FOOTNOTES: FootnoteEntry[] = [
  {
    id: "about-scope",
    content: (
      <>
        Công cụ chỉ kiểm tra câu chữ để hỗ trợ biên tập; không chấm phần trăm
        AI, không suy đoán tác giả và không kết luận gian lận.
      </>
    ),
  },
  {
    id: "about-limits",
    content: (
      <>
        Bộ ca kiểm thử hiện chưa có điểm chuẩn độc lập do người bản ngữ chấm
        chéo. Đọc thêm{" "}
        <a href={REPOSITORY_URL + "/tree/main/docs/research"}>
          nhật ký nghiên cứu
        </a>
        ,{" "}
        <a href={REPOSITORY_URL + "/blob/main/docs/limitations.md"}>
          giới hạn của công cụ
        </a>{" "}
        và <a href={REPOSITORY_URL + "/releases"}>các bản phát hành</a> trên
        GitHub.
      </>
    ),
  },
];

export default function AboutPage() {
  return (
    <ReadingLayout
      title="Vietnamese Writing Skills"
      introduction="Bộ công cụ mã nguồn mở soát lỗi tiếng Việt, câu dịch sát và khuôn văn AI mà vẫn giữ lại giọng riêng của người viết."
      contentsLabel="Mục lục về dự án"
      contents={[
        { href: "#purpose", label: "Cách biên tập" },
        { href: "#coverage", label: "Bên trong có gì" },
        { href: "#evidence", label: "Nguồn và đối chiếu" },
        { href: "#contribute", label: "Góp ví dụ" },
      ]}
    >
      <section id="purpose">
        <h2>Viết cho sếp khác viết cho bạn bè</h2>
        <p>
          Một email báo cáo tiến độ không thể dùng chung nhịp với một dòng tâm
          sự cuối tuần. Bộ hướng dẫn xét người đọc và ngữ cảnh trước rồi mới
          chọn chỗ nào đáng sửa.
        </p>
        <p>
          Câu nào đã tự nhiên thì giữ nguyên. Chỗ nào cần gọt thì dữ kiện, xưng
          hô, lập trường và mức chắc chắn của tác giả vẫn phải giữ đúng.
        </p>
      </section>
      <section id="coverage">
        <h2>Bên trong có gì</h2>
        <p>
          Trình soát web rà văn bản theo quy tắc cố định; bộ skill hướng dẫn AI
          biên tập cả đoạn. Tính năng viết lại và góp mẫu bật theo cấu hình dịch
          vụ.
          <FootnoteRef id="about-scope" index={1} />
        </p>
        <p>
          Hệ thống hiện có 4 skill, 63 quy tắc, 103 ví dụ và 211 ca kiểm thử
          biên tập, chia cho sáu ngữ cảnh: phổ thông, công việc, kỹ thuật, hành
          chính, mạng xã hội và marketing.
        </p>
      </section>
      <section id="evidence">
        <h2>Nguồn và đối chiếu</h2>
        <p>
          Bộ quy tắc tham khảo các bài viết tiếng Việt có nguồn, tài liệu chính
          thức và quy ước biên tập thực tế. Dự án tự soạn ca thử và ghi rõ những
          chi tiết nào không được phép mất đi sau khi sửa.
        </p>
        <p>
          <Link href="/examples">Trang ví dụ</Link> đăng nguyên văn kết quả AI
          kèm bản ghi để đối chiếu.
          <FootnoteRef id="about-limits" index={2} />
        </p>
      </section>
      <section id="contribute">
        <h2>Một câu nên giữ nguyên cũng đáng đem góp</h2>
        <p>
          Gặp chỗ công cụ bắt nhầm hoặc gợi ý chưa hợp? Gửi một đoạn ngắn kèm
          ngữ cảnh bạn viết cho ai và vì sao câu đó nên giữ nguyên. Nhớ bỏ thông
          tin riêng tư trước khi chia sẻ.
        </p>
        <p>
          Mã nguồn mở phát hành theo{" "}
          <a href={REPOSITORY_URL + "/blob/main/LICENSE"}>giấy phép MIT</a>.
        </p>
        <a href={REPOSITORY_URL + "/issues"} className="button-primary">
          Góp ý trên GitHub
        </a>
      </section>
      <FootnoteList items={ABOUT_FOOTNOTES} />
    </ReadingLayout>
  );
}
