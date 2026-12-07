import Link from "next/link";
import { ComparisonExplorer } from "../components/ComparisonExplorer";
import { Icon } from "../components/Icon";
import { InstallCommand } from "../components/InstallCommand";
import { SkillShowcase } from "../components/SkillShowcase";
import {
  FootnoteList,
  FootnoteRef,
  type FootnoteEntry,
} from "../components/ui/Footnotes";
import {
  PageActions,
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "../components/ui/PageHeader";
import {
  SectionBand,
  SectionBandDescription,
  SectionBandHeader,
  SectionBandTitle,
} from "../components/ui/SectionBand";
import {
  SurfaceCard,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle,
} from "../components/ui/SurfaceCard";
import comparisons from "../content/comparisons.json";
import { REPOSITORY_URL } from "../lib/repository";

const HOME_FOOTNOTES: FootnoteEntry[] = [
  {
    id: "no-ai-score",
    content: (
      <>
        Công cụ chỉ rà lỗi câu chữ theo quy tắc cố định và ngữ cảnh biên tập,
        không chấm phần trăm AI hay kết luận ai viết văn bản.
      </>
    ),
  },
  {
    id: "raw-outputs",
    content: (
      <>
        Tổng hợp từ ba đợt chạy subagent độc lập ngày 04/11/2026 (commit{" "}
        <code>845c379</code>), 04/12/2026 (commit <code>7cd6cb8</code>) và
        06/12/2026 (commit <code>ae2fa17</code>). Toàn bộ đầu ra đăng nguyên
        văn, chưa qua người bản ngữ chấm điểm độc lập.
      </>
    ),
  },
  {
    id: "no-storage",
    content: (
      <>
        Văn bản dán vào trình soát web được xử lý cho phiên hiện tại và không
        lưu vào cơ sở dữ liệu; tính năng viết lại chỉ gửi văn bản khi bạn bấm
        nút. Xem thêm tại <Link href="/privacy">Quyền riêng tư</Link>.
      </>
    ),
  },
];

export default function HomePage() {
  return (
    <>
      <PageHeader>
        <PageHeaderHeading>
          Văn phong đậm mùi AI?
          <br />
          <span>Nhân hóa lại cho hay.</span>
        </PageHeaderHeading>
        <PageHeaderDescription>
          Rà 63 quy tắc ngữ pháp, câu dịch sát tiếng Anh và khuôn văn AI ngay
          trên trình duyệt, hoặc gắn bộ 4 skill vào chatbot và AI agent.
          <FootnoteRef id="no-ai-score" index={1} />
        </PageHeaderDescription>
        <PageActions>
          <Link href="/check" className="button-primary">
            Soát văn bản <Icon name="arrow" width="18" height="18" />
          </Link>
          <Link href="/start" className="button-secondary">
            Dùng trong chatbot
          </Link>
        </PageActions>
        <div className="home-install">
          <InstallCommand variant="hero" label="Cài nhanh cho AI agent" />
        </div>
        <p className="home-facts">
          4 skill · 63 quy tắc · 103 ví dụ · 211 ca kiểm thử
        </p>
      </PageHeader>

      <SectionBand id="comparison" aria-labelledby="comparison-title">
        <div className="home-showcase">
          <header className="stage-specimen-head">
            <h2 id="comparison-title">
              Cùng một bản nháp, hai lượt AI biên tập
            </h2>
            <p>
              Một lượt chỉ nhận đề bài, lượt kia đọc thêm bộ skill tiếng Việt.
              <FootnoteRef id="raw-outputs" index={2} />
            </p>
          </header>
          <SurfaceCard className="showcase-frame">
            <ComparisonExplorer
              cases={comparisons.cases}
              initialId="technical"
            />
          </SurfaceCard>
          <div className="proof-end">
            <p>12 đề bài từ mail công việc, CSKH đến bài mạng xã hội.</p>
            <Link href="/examples" className="text-link action-link">
              Xem hết 12 cặp và bản ghi{" "}
              <Icon name="arrow" width="16" height="16" />
            </Link>
          </div>
        </div>
      </SectionBand>

      <SectionBand
        className="home-capabilities"
        aria-labelledby="capabilities-title"
      >
        <SectionBandHeader>
          <SectionBandTitle id="capabilities-title">
            Bốn skill tách riêng cho từng việc
          </SectionBandTitle>
          <SectionBandDescription>
            Chỉ cần một việc thì bấm từng thẻ xem ví dụ rồi cài lẻ.
          </SectionBandDescription>
        </SectionBandHeader>
        <SkillShowcase />
      </SectionBand>

      <SectionBand className="use-section" aria-labelledby="use-title">
        <SectionBandHeader>
          <SectionBandTitle id="use-title">
            Hỗ trợ nhiều nền tảng, mục đích
          </SectionBandTitle>
          <SectionBandDescription>
            Dùng trực tiếp trên web, gắn vào chatbot quen dùng, hoặc tích hợp
            vào AI agent và CI.
          </SectionBandDescription>
        </SectionBandHeader>
        <div className="use-grid">
          <SurfaceCard as="article" variant="featured">
            <SurfaceCardHeader>
              <SurfaceCardTitle>Trên web</SurfaceCardTitle>
              <SurfaceCardDescription>
                Dán văn bản để soát 63 quy tắc và thử viết lại theo ngữ cảnh.
                <FootnoteRef id="no-storage" index={3} />
              </SurfaceCardDescription>
            </SurfaceCardHeader>
            <SurfaceCardFooter>
              <Link href="/check" className="button-primary">
                Mở trình soát <Icon name="arrow" width="16" height="16" />
              </Link>
            </SurfaceCardFooter>
          </SurfaceCard>

          <SurfaceCard as="article">
            <SurfaceCardHeader>
              <SurfaceCardTitle>Trong chatbot</SurfaceCardTitle>
              <SurfaceCardDescription>
                Tải gói ZIP cho Claude và Gemini, hoặc dán prompt mẫu vào
                Project của ChatGPT.
              </SurfaceCardDescription>
            </SurfaceCardHeader>
            <SurfaceCardFooter>
              <Link href="/start" className="text-link action-link">
                Chọn chatbot <Icon name="arrow" width="16" height="16" />
              </Link>
            </SurfaceCardFooter>
          </SurfaceCard>

          <SurfaceCard as="article">
            <SurfaceCardHeader>
              <SurfaceCardTitle>Trong AI agent và CI</SurfaceCardTitle>
              <SurfaceCardDescription>
                Cài bằng <code>npx skills</code> cho Cursor, Claude Code, Codex,
                hoặc chạy tự động trên PR bằng gói Python.
              </SurfaceCardDescription>
            </SurfaceCardHeader>
            <SurfaceCardFooter>
              <a
                href={REPOSITORY_URL + "/blob/main/README.md"}
                className="text-link action-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                Xem trên GitHub <Icon name="external" width="15" height="15" />
              </a>
            </SurfaceCardFooter>
          </SurfaceCard>
        </div>
      </SectionBand>

      <SectionBand className="faq-section" aria-labelledby="faq-title">
        <div className="faq-grid">
          <div className="faq-heading">
            <h2 id="faq-title">FAQ</h2>
            <p>
              <Link href="/guide" className="text-link action-link">
                Đọc hướng dẫn đầy đủ{" "}
                <Icon name="arrow" width="16" height="16" />
              </Link>
            </p>
          </div>
          <div className="faq-list">
            <details>
              <summary>Vào thử trên web có cần tạo tài khoản không?</summary>
              <p>
                Không. Mở trình soát rồi dán bài của bạn hoặc bấm đoạn mẫu có
                sẵn.
              </p>
            </details>
            <details>
              <summary>Chatbot không có mục Skills thì dùng kiểu gì?</summary>
              <p>
                Bạn cứ copy prompt mẫu dán thẳng vào khung chat, hoặc tạo
                Project trên ChatGPT hay Gem trên Gemini rồi đính kèm tệp{" "}
                <code>huong-dan-tieng-viet.md</code> để dùng lại nhiều lần.
              </p>
            </details>
            <details>
              <summary>Gặp chỗ bắt nhầm thì báo ở đâu?</summary>
              <p>
                Mở{" "}
                <a
                  className="text-link"
                  href={REPOSITORY_URL + "/issues"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  issue trên GitHub
                </a>{" "}
                kèm đoạn mẫu và ngữ cảnh. Báo câu nào nên giữ nguyên cũng giúp
                bộ quy tắc bớt sửa thừa.
              </p>
            </details>
          </div>
        </div>
      </SectionBand>

      <FootnoteList items={HOME_FOOTNOTES} />
    </>
  );
}
