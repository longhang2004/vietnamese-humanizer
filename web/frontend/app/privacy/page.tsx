import type { Metadata } from "next";
import Link from "next/link";
import { ReadingLayout } from "../../components/ReadingLayout";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Quyền riêng tư và điều khoản",
  description:
    "Cách bộ skill Vietnamese Writing Skills, plugin chatbot và trang web xử lý văn bản, đóng góp và phản hồi ẩn danh.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <ReadingLayout
      title="Quyền riêng tư và điều khoản"
      introduction="Cách bộ skill, plugin chatbot và trang web xử lý văn bản bạn nhập."
      contentsLabel="Mục lục quyền riêng tư"
      contents={[
        { href: "#chatbot-skills", label: "Skill và plugin chatbot" },
        { href: "#web-checker", label: "Trang web và trình soát" },
        { href: "#contributions", label: "Đóng góp và đánh giá" },
        { href: "#terms", label: "Điều khoản và hỗ trợ" },
      ]}
    >
      <section id="chatbot-skills">
        <h2>Bộ skill và plugin chatbot</h2>
        <p>
          Các gói cài cho ChatGPT, Claude, Gemini và Claude Code chỉ chứa tài
          liệu hướng dẫn biên tập bằng Markdown và icon đi kèm. Bộ skill không
          chứa mã thực thi gọi API ngoài, không chạy máy chủ riêng và không thu
          thập hay lưu trữ hội thoại của bạn.
        </p>
        <p>
          Khi bạn dùng skill trong ChatGPT, Claude, Gemini hoặc công cụ agent
          khác, nội dung trò chuyện tuân theo chính sách bảo mật của chính nền
          tảng bạn đang sử dụng.
        </p>
      </section>
      <section id="web-checker">
        <h2>Trang web và trình soát</h2>
        <p>
          Trang <Link href="/start">Dùng trong chatbot</Link> và các tệp tải về
          hoạt động tĩnh, không gửi văn bản lên máy chủ của dự án.
        </p>
        <p>
          Trên trang <Link href="/check">Soát văn bản</Link>, đoạn văn bản bạn
          gửi để rà quy tắc chỉ được xử lý cho phản hồi hiện tại và không được
          lưu vào cơ sở dữ liệu. Tính năng viết lại bằng AI chỉ gửi văn bản tới
          nhà cung cấp model đã cấu hình khi bạn chủ động bấm nút viết lại và
          backend cho phép tính năng đó.
        </p>
      </section>
      <section id="contributions">
        <h2>Đóng góp mẫu và đánh giá ẩn danh</h2>
        <p>
          Trang <Link href="/contribute">Góp ví dụ</Link> và{" "}
          <Link href="/review">Đánh giá bản sửa</Link> chỉ lưu dữ liệu khi bạn
          chủ động gửi biểu mẫu hoặc phiếu chọn. Các trang này không yêu cầu
          đăng nhập tài khoản và dùng khóa phiên ẩn danh để tránh trùng lặp
          phiếu.
        </p>
        <p>
          Vui lòng xóa thông tin cá nhân, thông tin mật và dữ liệu không được
          phép chia sẻ trước khi gửi mẫu đóng góp.
        </p>
      </section>
      <section id="terms">
        <h2>Điều khoản sử dụng và hỗ trợ</h2>
        <p>
          Trang web sử dụng Vercel Analytics ở mức lượt xem cơ bản, không đặt
          cookie theo dõi cá nhân. Toàn bộ mã nguồn và tài liệu skill được phát
          hành theo{" "}
          <a
            href={REPOSITORY_URL + "/blob/main/LICENSE"}
            target="_blank"
            rel="noopener noreferrer"
          >
            giấy phép MIT
          </a>
          .
        </p>
        <p>
          Kết quả soát lỗi và gợi ý biên tập chỉ mang tính hỗ trợ; bạn cần đọc
          lại số liệu, tên riêng, điều kiện và cam kết trước khi sử dụng hoặc
          đăng tải. Nếu cần hỗ trợ hoặc báo lỗi, hãy mở mục{" "}
          <a
            href={REPOSITORY_URL + "/issues"}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub Issues
          </a>
          .
        </p>
      </section>
    </ReadingLayout>
  );
}
