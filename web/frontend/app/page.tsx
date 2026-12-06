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
            Chữa văn sáo.
            <br />
            <span>Giữ nguyên nết viết.</span>
          </h1>
          <p className="home-lead hero-stagger" style={stagger(1)}>
            Bắt mấy câu nghe như Google Dịch đội lốt thông cáo báo chí, gọt cho
            ra tiếng Việt người thật nói — trên web, trong chatbot hay ngay
            trong AI agent.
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
            4 skill chuyên trị · 63 quy tắc bắt bài · 103 ví dụ · 211 ca kiểm
            thử bảo toàn
          </p>
        </div>

        <div
          id="comparison"
          className="home-showcase hero-stagger"
          style={stagger(5)}
          aria-labelledby="comparison-title"
        >
          <header className="stage-specimen-head">
            <h2 id="comparison-title">Cùng một bản nháp. Hai số phận.</h2>
            <p>
              Cùng một đề bài, cùng một bản gốc. Một lượt AI tự bơi; lượt kia có
              đọc thêm bộ hướng dẫn tiếng Việt cho đỡ ngáo chữ.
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
              12 ca đối chiếu từ email công sở, review đồ công nghệ, tin nhắn
              CSKH, giữ giọng vùng miền tới bài mạng xã hội đầy khuôn AI.
            </p>
            <Link href="/examples" className="text-link action-link">
              Xem đủ 12 ca và bản ghi gốc{" "}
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
          <h2 id="capabilities-title">Bốn bộ skill, mỗi bộ trị một nết</h2>
          <p className="section-description">
            Bấm từng thẻ để xem câu trước–sau đổi thế nào, ưng bộ nào thì chép
            lệnh cài riêng bộ đó.
          </p>
        </div>
        <SkillShowcase />
      </section>

      <section
        className="use-section reveal-section"
        aria-labelledby="use-title"
      >
        <div className="section-head-centered">
          <h2 id="use-title">Chọn chỗ tiện tay nhất</h2>
          <p>
            Chạy thẳng trên trình duyệt, ném vào chatbot quen dùng hoặc cài luôn
            cho AI agent đỡ phải dặn lại mỗi lần.
          </p>
        </div>
        <div className="use-grid">
          <SpotlightCard as="article" className="use-card use-card--featured">
            <div>
              <h3>Trên web</h3>
              <p>
                Dán bài vào là rà liền 63 quy tắc, chỉ tận mặt dòng nào nghe hơi
                nhựa rồi thử viết lại theo đúng hoàn cảnh.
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
                Tải gói ZIP cho Claude, Gemini hoặc chép sẵn yêu cầu mẫu quăng
                qua ChatGPT — khỏi cần nhớ cả sớ quy tắc.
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
                Gắn vào Cursor, Claude Code, Codex hay Antigravity bằng đúng một
                dòng lệnh <code>npx skills</code> ở đầu trang.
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
          <h2 id="faq-title">Mấy câu hay bị hỏi</h2>
          <p>
            <Link href="/guide" className="text-link action-link">
              Xem hướng dẫn <Icon name="arrow" width="16" height="16" />
            </Link>
          </p>
        </div>
        <div className="faq-list">
          <details>
            <summary>
              Vào thử ngay trên web được không, có bắt đăng ký không?
            </summary>
            <p>
              Được, không cần tài khoản gì cả. Mở trình soát rồi dán bài của bạn
              hoặc bấm đoạn mẫu có sẵn. Mỗi chỗ bị gọi tên đều có dòng, lý do và
              gợi ý để bạn tự chốt — thích thì sửa, không ưng thì kệ.
            </p>
          </details>
          <details>
            <summary>
              Chatbot của tôi không có mục Skills thì đứng nhìn à?
            </summary>
            <p>
              Không đến mức đó. Bạn cứ chép yêu cầu mẫu dán thẳng vào khung
              chat. Nếu chatbot đọc được tệp, đính kèm thêm bộ hướng dẫn đầy đủ
              là nó hiểu bài ngay.
            </p>
          </details>
          <details>
            <summary>
              Hai bản so sánh có phải tự viết tay cho đẹp mặt skill không?
            </summary>
            <p>
              Không. Dự án chạy ba đợt subagent độc lập trên cùng đề bài (6 ca
              ngày 04/11/2026, 4 ca ngày 04/12/2026 và 2 ca gỡ khuôn AI mạng xã
              hội ngày 06/12/2026). Một lượt chỉ nhận đề; lượt kia đọc thêm bộ
              skill. Cả hai bản đều đăng nguyên văn, kèm bản ghi và mã băm trên
              GitHub để bạn tự kiểm.
            </p>
          </details>
          <details>
            <summary>
              Gặp chỗ công cụ bắt nhầm hoặc muốn góp kèo sửa hay hơn thì gửi
              đâu?
            </summary>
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
              rồi ném đoạn văn vào kèm ngữ cảnh. Nhóm làm dự án sẽ đọc từng ca
              trước khi đưa vào bộ dữ liệu — mấy câu nên giữ nguyên còn quý hơn
              câu bị sửa lố.
            </p>
          </details>
        </div>
      </section>
    </>
  );
}
