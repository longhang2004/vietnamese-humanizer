import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLayout } from "../../components/ReadingLayout";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Về dự án",
  description:
    "Bên trong Vietnamese Writing Skills có gì, lấy nguồn từ đâu, và giới hạn của bộ công cụ tiếng Việt mã nguồn mở này.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <ReadingLayout
      title="Vietnamese Writing Skills"
      introduction="Bộ đồ nghề mã nguồn mở giúp tiếng Việt bớt sáo, bớt dịch sát mà không tẩy trắng giọng người viết."
      contentsLabel="Mục lục về dự án"
      contents={[
        { href: "#purpose", label: "Cách biên tập" },
        { href: "#coverage", label: "Bên trong có gì" },
        { href: "#evidence", label: "Nguồn và giới hạn" },
        { href: "#contribute", label: "Góp ví dụ" },
      ]}
    >
      <section id="purpose">
        <h2>Viết cho sếp khác viết cho bạn nhậu</h2>
        <p>
          Một email báo cáo tiến độ không thể dùng chung nhịp với một status
          than trời mưa cuối tuần. Bộ hướng dẫn nhìn người đọc và hoàn cảnh
          trước khi đụng vào câu chữ.
        </p>
        <p>
          Câu nào đã xuôi tai thì giữ nguyên — khỏi sửa cho có việc. Chỗ nào cần
          gọt thì số liệu, xưng hô, lập trường lẫn mức chắc chắn của tác giả vẫn
          nằm nguyên ở đó.
        </p>
      </section>
      <section id="coverage">
        <h2>Bên trong có gì, và không làm gì</h2>
        <p>
          Trình soát web bắt lỗi bằng quy tắc cứng. Bộ skill dặn AI cách biên
          tập cả đoạn. Phần viết lại bằng Gemini hay góp mẫu chỉ hiện khi cấu
          hình dịch vụ bật sẵn.
        </p>
        <p>
          Hệ thống hiện có 4 skill, 63 quy tắc, 103 ví dụ và 211 ca kiểm thử
          biên tập, chia theo sáu ngữ cảnh: phổ thông, công việc, kỹ thuật, hành
          chính, mạng xã hội và marketing.
        </p>
        <p>
          Công cụ chỉ soi câu chữ — tuyệt đối không chơi trò “chấm % AI”, đoán
          ai gõ phím hay kết tội gian lận.
        </p>
      </section>
      <section id="evidence">
        <h2>Nguồn đâu ra, đã kiểm tới mức nào?</h2>
        <p>
          Bộ quy tắc bám vào văn bản tiếng Việt có nguồn, tài liệu chính thức và
          kinh nghiệm biên tập thực tế. Dự án tự viết ca thử và ghi rõ từng chi
          tiết bắt buộc phải giữ lại sau khi sửa.
        </p>
        <p>
          <Link href="/examples">Trang ví dụ</Link> đăng nguyên văn đầu ra của
          AI kèm bản ghi để đối chiếu; bộ ca kiểm thử hiện chưa có thang điểm
          độc lập do người bản ngữ chấm chéo.
        </p>
        <p>
          Đọc thêm{" "}
          <a href={REPOSITORY_URL + "/tree/main/docs/research"}>
            nhật ký nghiên cứu
          </a>
          ,{" "}
          <a href={REPOSITORY_URL + "/blob/main/docs/limitations.md"}>
            những chỗ công cụ chịu thua
          </a>{" "}
          và <a href={REPOSITORY_URL + "/releases"}>các bản phát hành</a> trên
          GitHub.
        </p>
      </section>
      <section id="contribute">
        <h2>Một câu nên giữ nguyên cũng đáng đem góp</h2>
        <p>
          Bị công cụ bắt nhầm hay thấy gợi ý nghe hơi nhựa? Cứ gửi một đoạn
          ngắn, nói rõ bạn viết cho ai và vì sao câu đó nên giữ. Nhớ xóa thông
          tin riêng tư trước khi đăng.
        </p>
        <p>
          Mã nguồn mở phát hành theo{" "}
          <a href={REPOSITORY_URL + "/blob/main/LICENSE"}>giấy phép MIT</a>.
        </p>
        <a href={REPOSITORY_URL + "/issues"} className="button-primary">
          Góp ý trên GitHub
        </a>
      </section>
    </ReadingLayout>
  );
}
