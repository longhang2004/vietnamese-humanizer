import Link from "next/link";
import type { CSSProperties } from "react";
import { ComparisonExplorer } from "../components/ComparisonExplorer";
import { Icon } from "../components/Icon";
import { InstallCommand } from "../components/InstallCommand";
import { SkillShowcase } from "../components/SkillShowcase";
import { SpotlightCard } from "../components/SpotlightCard";
import comparisons from "../content/comparisons.json";
import { REPOSITORY_URL } from "../lib/repository";

function stagger(step: number): CSSProperties {
  return { "--stagger": step } as CSSProperties;
}

export default function HomePage() {
  return (
    <>
      <section className="home-stage" aria-labelledby="home-title">
        <div className="home-hero">
          <h1 id="home-title" className="hero-stagger" style={stagger(0)}>
            Sửa mấy câu tiếng Việt
            <br />
            <span>nghe y như AI mới tập nói</span>
          </h1>
          <p className="home-lead hero-stagger" style={stagger(1)}>
            Nhờ AI viết giùm xong đọc lại toàn thấy “trong bối cảnh không ngừng
            phát triển” với “không phải X mà là Y”. Bộ quy tắc này dùng để lọc
            mấy câu sáo đó ra, giữ lại đúng giọng bạn hay viết.
          </p>
          <div className="home-actions hero-stagger" style={stagger(2)}>
            <Link href="/check" className="button-primary">
              Soát văn bản <Icon name="arrow" width="18" height="18" />
            </Link>
            <Link href="/start" className="button-secondary">
              Dùng trong chatbot
            </Link>
          </div>
          <div className="home-install hero-stagger" style={stagger(3)}>
            <InstallCommand
              variant="hero"
              label="Hoặc cài thẳng vào AI agent"
            />
          </div>
          <p className="home-facts hero-stagger" style={stagger(4)}>
            4 skill · 63 quy tắc · 103 ví dụ · 211 ca kiểm thử
          </p>
        </div>

        <div
          id="comparison"
          className="home-showcase hero-stagger"
          style={stagger(5)}
          aria-labelledby="comparison-title"
        >
          <header className="stage-specimen-head">
            <h2 id="comparison-title">Cho hai con AI sửa cùng một đoạn</h2>
            <p>
              Cùng một đề, bên trái chạy chay còn bên phải cho đọc thêm bộ
              skill. Ra sao để yên vậy.
            </p>
          </header>
          <SpotlightCard className="showcase-frame beam-edge">
            <ComparisonExplorer
              cases={comparisons.cases}
              initialId="technical"
            />
          </SpotlightCard>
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
        className="home-capabilities reveal-section"
        aria-labelledby="capabilities-title"
      >
        <div className="section-head-centered">
          <h2 id="capabilities-title">
            Bốn skill tách riêng, cần cái nào lấy cái đó
          </h2>
          <p className="section-description">
            Chỉ cần một việc thì bấm từng thẻ xem thử rồi cài lẻ.
          </p>
        </div>
        <SkillShowcase />
      </section>

      <section
        className="use-section reveal-section"
        aria-labelledby="use-title"
      >
        <div className="section-head-centered">
          <h2 id="use-title">Dùng ở chỗ nào tiện tay nhất</h2>
          <p>
            Chạy thẳng trên trình duyệt, ném vào chatbot quen dùng hoặc cài luôn
            cho AI agent trên máy.
          </p>
        </div>
        <div className="use-grid">
          <SpotlightCard as="article" className="use-card use-card--featured">
            <div>
              <h3>Ngay trên web</h3>
              <p>
                Dán bài vào soát thử 63 quy tắc, xem chỗ nào cấn rồi thử viết
                lại theo ngữ cảnh. Không cần đăng nhập.
              </p>
            </div>
            <Link href="/check" className="button-primary">
              Mở trình soát <Icon name="arrow" width="16" height="16" />
            </Link>
          </SpotlightCard>

          <SpotlightCard as="article" className="use-card">
            <div>
              <h3>Trong chatbot</h3>
              <p>
                Có sẵn gói ZIP cho Claude và Gemini. Còn ChatGPT thì chép đoạn
                prompt mẫu dán vào Project là xong.
              </p>
            </div>
            <Link href="/start" className="text-link action-link">
              Lấy prompt và gói tải <Icon name="arrow" width="16" height="16" />
            </Link>
          </SpotlightCard>

          <SpotlightCard as="article" className="use-card">
            <div>
              <h3>Trong AI agent và CI</h3>
              <p>
                Cài bằng <code>npx skills</code> cho Cursor, Claude Code, Codex,
                hoặc cài gói Python chạy tự động mỗi lần mở PR.
              </p>
            </div>
            <a
              href={REPOSITORY_URL + "/blob/main/README.md"}
              className="text-link action-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Xem trên GitHub <Icon name="external" width="15" height="15" />
            </a>
          </SpotlightCard>
        </div>
      </section>

      <section
        className="faq-section reveal-section"
        aria-labelledby="faq-title"
      >
        <div className="faq-heading">
          <h2 id="faq-title">Vài câu hay gặp</h2>
          <p>
            <Link href="/guide" className="text-link action-link">
              Đọc hướng dẫn đầy đủ <Icon name="arrow" width="16" height="16" />
            </Link>
          </p>
        </div>
        <div className="faq-list">
          <details>
            <summary>Vào thử trên web có cần tạo tài khoản không?</summary>
            <p>
              Không. Mở trình soát rồi dán bài của bạn hoặc bấm đoạn mẫu có sẵn.
              Đoạn bạn dán vào xử lý xong là bỏ, không lưu vào cơ sở dữ liệu.
            </p>
          </details>
          <details>
            <summary>Chatbot không có mục Skills thì dùng kiểu gì?</summary>
            <p>
              Bạn cứ copy yêu cầu mẫu dán thẳng vào khung chat, hoặc tạo một
              Project trên ChatGPT hay Gem trên Gemini rồi đính kèm tệp hướng
              dẫn đầy đủ để dùng lại nhiều lần.
            </p>
          </details>
          <details>
            <summary>Công cụ này có chấm phần trăm AI không?</summary>
            <p>
              Không. Nó chỉ nhắc mấy chỗ câu chữ nghe sáo hoặc dịch sát tiếng
              Anh, không đoán xem người hay máy viết. Còn 12 cặp đối chiếu ở
              trên là kết quả chạy độc lập qua 3 đợt (04/11/2026, 04/12/2026 và
              06/12/2026), đăng nguyên văn kèm mã băm trên GitHub.
            </p>
          </details>
          <details>
            <summary>Gặp chỗ bắt nhầm thì báo ở đâu?</summary>
            <p>
              Gặp chỗ công cụ bắt nhầm hay sửa vô duyên, bạn mở{" "}
              <a
                className="text-link"
                href={REPOSITORY_URL + "/issues"}
                target="_blank"
                rel="noopener noreferrer"
              >
                issue trên GitHub
              </a>{" "}
              gửi kèm đoạn mẫu là được. Báo câu nào nên giữ nguyên cũng rất có
              ích.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
