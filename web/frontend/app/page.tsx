import Link from "next/link";
import { ComparisonExplorer } from "../components/ComparisonExplorer";
import { Icon } from "../components/Icon";
import { InstallCommand } from "../components/InstallCommand";
import { SkillShowcase } from "../components/SkillShowcase";
import comparisons from "../content/comparisons.json";
import { REPOSITORY_URL } from "../lib/repository";

export default function HomePage() {
  return (
    <>
      <section className="home-stage" aria-labelledby="home-title">
        <div className="home-hero-grid">
          <div className="home-hero">
            <h1 id="home-title">
              Sửa mấy câu tiếng Việt nghe y như AI mới tập nói
            </h1>
            <p className="home-lead">
              Ai cũng từng dán một đoạn ChatGPT viết ra rồi thấy nó cứ “trong
              bối cảnh không ngừng phát triển” với “không phải X mà là Y”. Mình
              làm bộ quy tắc này để lọc bớt mấy thứ đó, giữ lại đúng kiểu bạn
              vẫn hay nói chuyện bình thường.
            </p>
            <div className="home-actions">
              <Link href="/check" className="button-primary">
                Soát văn bản <Icon name="arrow" width="18" height="18" />
              </Link>
              <Link href="/start" className="button-secondary">
                Dùng trong chatbot
              </Link>
            </div>
            <div className="home-install">
              <InstallCommand
                variant="hero"
                label="Hoặc cài thẳng vào AI agent"
              />
            </div>
          </div>

          <aside
            className="hero-specimen"
            aria-label="Ví dụ trước và sau khi sửa"
          >
            <p className="hero-specimen-title">Một ca gặp suốt ngày</p>
            <div className="hero-specimen-block hero-specimen-before">
              <span>Trước</span>
              <p>
                Trong bối cảnh thị trường không ngừng biến động, việc tối ưu quy
                trình kiểm thử đóng vai trò vô cùng then chốt trong việc nâng
                cao chất lượng sản phẩm.
              </p>
            </div>
            <div className="hero-specimen-block hero-specimen-after">
              <span>Sau</span>
              <p>
                Thị trường đổi nhanh, nên nhóm phải rà kỹ khâu kiểm thử để sản
                phẩm bớt lỗi.
              </p>
            </div>
            <p className="hero-specimen-caption">
              Cắt 17 chữ rỗng, ý chính còn nguyên.
            </p>
          </aside>
        </div>

        <div
          id="comparison"
          className="home-showcase"
          aria-labelledby="comparison-title"
        >
          <header className="stage-specimen-head">
            <h2 id="comparison-title">Cho hai con AI sửa cùng một đoạn</h2>
            <p>
              Bên trái chỉ nhận đề bài. Bên phải đọc thêm bộ skill này. Mình bê
              nguyên kết quả lên đây, không sửa tay thêm chữ nào.
            </p>
          </header>
          <div className="showcase-frame">
            <ComparisonExplorer
              cases={comparisons.cases}
              initialId="technical"
            />
          </div>
          <div className="proof-end">
            <p>
              Hiện có 12 đề bài đủ kiểu, từ mail công việc tới bài LinkedIn.
            </p>
            <Link href="/examples" className="text-link action-link">
              Xem hết 12 cặp và bản ghi{" "}
              <Icon name="arrow" width="16" height="16" />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="home-capabilities"
        aria-labelledby="capabilities-title"
      >
        <div className="section-head">
          <h2 id="capabilities-title">
            Bốn skill tách riêng, cần cái nào lấy cái đó
          </h2>
          <p>
            Không thích cài cả cục thì bấm từng thẻ xem ví dụ rồi chép lệnh cài
            lẻ.
          </p>
        </div>
        <SkillShowcase />
      </section>

      <section className="use-section" aria-labelledby="use-title">
        <div className="section-head">
          <h2 id="use-title">Dùng ở chỗ nào tiện tay nhất</h2>
        </div>
        <div className="use-list">
          <article className="use-row">
            <h3>Ngay trên web</h3>
            <p>Dán bài vào soát 63 lỗi hay gặp. Nhanh, không cần đăng nhập.</p>
            <Link href="/check" className="text-link action-link">
              Mở trình soát <Icon name="arrow" width="16" height="16" />
            </Link>
          </article>

          <article className="use-row">
            <h3>Trong ChatGPT, Claude, Gemini</h3>
            <p>
              Có sẵn gói ZIP cho Claude và Gemini. Còn ChatGPT thì chép đoạn
              prompt mẫu dán vào Project là xong.
            </p>
            <Link href="/start" className="text-link action-link">
              Lấy prompt và gói tải <Icon name="arrow" width="16" height="16" />
            </Link>
          </article>

          <article className="use-row">
            <h3>Trong Cursor, Claude Code, CI</h3>
            <p>
              Cài bằng <code>npx skills</code> cho agent, hoặc cài gói Python
              chạy tự động mỗi lần mở PR.
            </p>
            <a
              href={REPOSITORY_URL + "/blob/main/README.md"}
              className="text-link action-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Xem trên GitHub <Icon name="external" width="15" height="15" />
            </a>
          </article>
        </div>
      </section>

      <section className="notes-section" aria-labelledby="notes-title">
        <div className="notes-heading">
          <h2 id="notes-title">Nói trước vài điều đỡ hiểu nhầm</h2>
          <p>
            <Link href="/guide" className="text-link action-link">
              Đọc hướng dẫn đầy đủ <Icon name="arrow" width="16" height="16" />
            </Link>
          </p>
        </div>
        <div className="notes-list">
          <div className="note-item">
            <h3>Không chấm % AI</h3>
            <p>
              Công cụ chỉ chỉ ra mấy chỗ câu chữ bị sáo hoặc dịch sát, còn ai
              viết kệ họ.
            </p>
          </div>
          <div className="note-item">
            <h3>Không bắt tạo tài khoản</h3>
            <p>
              Đoạn bạn dán lên trình soát web xử lý xong là bỏ, không lưu vào cơ
              sở dữ liệu.
            </p>
          </div>
          <div className="note-item">
            <h3>Bắt nhầm là chuyện bình thường</h3>
            <p>
              Tiếng Việt lắt léo lắm. Gặp chỗ công cụ sửa vớ vẩn cứ mở{" "}
              <a
                className="text-link"
                href={REPOSITORY_URL + "/issues"}
                target="_blank"
                rel="noopener noreferrer"
              >
                issue trên GitHub
              </a>{" "}
              góp ý kèm đoạn mẫu. Mấy câu nên giữ nguyên còn quý hơn câu sửa
              thừa.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
