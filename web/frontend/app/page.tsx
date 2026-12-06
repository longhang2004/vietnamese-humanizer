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
            Sửa câu chữ.
            <br />
            <span>Giữ giọng riêng.</span>
          </h1>
          <p className="home-lead hero-stagger" style={stagger(1)}>
            Soát lỗi tiếng Việt, bỏ câu dịch sáo và giữ đúng giọng người viết —
            trên web, trong chatbot hoặc ngay trong AI agent.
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
            <InstallCommand variant="hero" label="Cài nhanh cho AI agent" />
          </div>
          <p className="home-facts hero-stagger" style={stagger(4)}>
            4 skill chuyên biệt · 63 quy tắc soát · 103 ví dụ · 211 ca kiểm thử
          </p>
        </div>

        <div
          id="comparison"
          className="home-showcase hero-stagger"
          style={stagger(5)}
          aria-labelledby="comparison-title"
        >
          <header className="stage-specimen-head">
            <h2 id="comparison-title">Cùng một bản nháp. Hai bản sửa.</h2>
            <p>
              Hai lượt AI nhận cùng đoạn gốc và yêu cầu. Một lượt đọc thêm bộ
              hướng dẫn tiếng Việt.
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
              12 chủ đề đối chiếu từ email công việc, review, CSKH, giữ giọng
              vùng miền đến bài mạng xã hội gỡ khuôn AI.
            </p>
            <Link href="/examples" className="text-link action-link">
              Xem đầy đủ ví dụ và bản ghi{" "}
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
          <h2 id="capabilities-title">Bốn skill chuyên biệt cho tiếng Việt</h2>
          <p className="section-description">
            Chọn từng bộ hướng dẫn để xem ví dụ sửa thực tế và lấy lệnh cài
            riêng.
          </p>
        </div>
        <SkillShowcase />
      </section>

      <section
        className="use-section reveal-section"
        aria-labelledby="use-title"
      >
        <div className="section-head-centered">
          <h2 id="use-title">Chọn cách bắt đầu</h2>
          <p>
            Dùng trực tiếp trên trình duyệt, tải gói cho chatbot hoặc cài vào
            agent dòng lệnh.
          </p>
        </div>
        <div className="use-grid">
          <SpotlightCard as="article" className="use-card use-card--featured">
            <div>
              <h3>Trên web</h3>
              <p>
                Dán văn bản để soát tức thì 63 quy tắc, xem vị trí lỗi và thử
                viết lại theo ngữ cảnh.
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
                Tải gói ZIP cho Claude, Gemini hoặc chép yêu cầu mẫu có sẵn sang
                ChatGPT và chatbot khác.
              </p>
            </div>
            <Link href="/start" className="text-link action-link">
              Chọn chatbot <Icon name="arrow" width="16" height="16" />
            </Link>
          </SpotlightCard>

          <SpotlightCard as="article" className="use-card">
            <div>
              <h3>Trong AI agent</h3>
              <p>
                Cài vào Cursor, Claude Code, Codex hay Antigravity bằng lệnh{" "}
                <code>npx skills</code> ở đầu trang.
              </p>
            </div>
            <a
              href={REPOSITORY_URL + "/blob/main/README.md"}
              className="text-link action-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Xem hướng dẫn trên GitHub{" "}
              <Icon name="external" width="15" height="15" />
            </a>
          </SpotlightCard>
        </div>
      </section>

      <section
        className="faq-section reveal-section"
        aria-labelledby="faq-title"
      >
        <div className="faq-heading">
          <h2 id="faq-title">Câu hỏi thường gặp</h2>
          <p>
            <Link href="/guide" className="text-link action-link">
              Xem hướng dẫn <Icon name="arrow" width="16" height="16" />
            </Link>
          </p>
        </div>
        <div className="faq-list">
          <details>
            <summary>Tôi có thể thử ngay trên web không?</summary>
            <p>
              Có. Mở trình soát và dùng đoạn mẫu hoặc dán văn bản của bạn. Mỗi
              phát hiện ghi vị trí, lý do và gợi ý để bạn cân nhắc.
            </p>
          </details>
          <details>
            <summary>Nếu chatbot của tôi chưa có mục Skills?</summary>
            <p>
              Bạn vẫn có thể dán yêu cầu mẫu vào cuộc trò chuyện. Nếu chatbot hỗ
              trợ đọc tệp, hãy đính kèm bộ hướng dẫn đầy đủ.
            </p>
          </details>
          <details>
            <summary>Hai bản ví dụ được tạo ra sao?</summary>
            <p>
              Dự án ghi nhận ba đợt chạy subagent độc lập trên cùng đề bài (6 đề
              bài ngày 04/11/2026, 4 đề bài ngày 04/12/2026 và 2 đề bài gỡ khuôn
              AI mạng xã hội ngày 06/12/2026). Một lượt chỉ đọc đề bài; lượt kia
              đọc thêm bộ hướng dẫn tiếng Việt. Bạn có thể đọc nguyên văn cả hai
              kết quả cùng đề bài và bản ghi trên GitHub.
            </p>
          </details>
          <details>
            <summary>Tôi có thể gửi góp ý ở đâu?</summary>
            <p>
              Mở{" "}
              <a
                className="text-link"
                href={REPOSITORY_URL + "/issues"}
                target="_blank"
                rel="noopener noreferrer"
              >
                một issue trên GitHub
              </a>{" "}
              để góp ý hoặc báo lỗi. Nhóm duy trì sẽ xem các ví dụ đóng góp
              trước khi đưa vào bộ dữ liệu.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
