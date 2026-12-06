import type { Metadata } from "next";
import Link from "next/link";
import { ReadingHeader } from "../../components/ReadingLayout";
import styles from "../../components/ReadingLayout.module.css";
import { ComparisonExplorer } from "../../components/ComparisonExplorer";
import { ABReviewEntry } from "../../components/ABReview";
import comparisons from "../../content/comparisons.json";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Ví dụ biên tập",
  description:
    "Đọc 12 cặp bản sửa nguyên văn qua ba đợt chạy AI. Mỗi cặp có cùng đoạn gốc, yêu cầu và bản ghi để đối chiếu.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return (
    <div className={styles.examples}>
      <ReadingHeader title="Câu chữ thay đổi ra sao?">
        Đọc hai bản sửa từ cùng một bản nháp. Một lượt AI dùng thêm bộ hướng dẫn
        tiếng Việt. Mười hai cặp này minh họa cách sửa qua từng đề bài thực tế.
      </ReadingHeader>
      <ComparisonExplorer
        cases={comparisons.cases}
        initialId="technical"
        headingLevel={2}
      />
      <details className={styles.methodology}>
        <summary>Cách tạo các cặp ví dụ</summary>
        <p>
          Bộ ví dụ gồm ba đợt ghi nhận độc lập: 6 cặp ngày 04/11/2026 (hai agent
          Codex, agent dùng skill đọc tại commit <code>845c379</code>), 4 cặp mở
          rộng ngày 04/12/2026 cho review, chính luận, CSKH và giữ sắc thái vùng
          miền (hai subagent research, agent dùng skill đọc tại commit{" "}
          <code>7cd6cb8</code>) và 2 cặp gỡ khuôn AI mạng xã hội ngày 06/12/2026
          (hai subagent research, agent dùng skill đọc tại commit{" "}
          <code>ae2fa17</code>). Tất cả cặp đều được đăng nguyên văn.
        </p>
        <p>
          Các agent trong mỗi đợt nhận cùng đề bài và đoạn gốc. Mã phiên bản chi
          tiết của nhà cung cấp và seed không được môi trường hiển thị. Các ví
          dụ này chưa qua chấm độc lập của người đọc bản ngữ.
        </p>
        <p>
          Bạn có thể đối chiếu toàn bộ đề bài, bản ghi và mã băm nguồn tại{" "}
          <a
            className="text-link"
            href={
              REPOSITORY_URL +
              "/tree/main/docs/research/2026-11-04-web-comparisons"
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            đợt 11/2026
          </a>
          ,{" "}
          <a
            className="text-link"
            href={
              REPOSITORY_URL +
              "/tree/main/docs/research/2026-12-04-wave-ab-comparisons"
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            đợt 04/12/2026
          </a>{" "}
          và{" "}
          <a
            className="text-link"
            href={
              REPOSITORY_URL +
              "/tree/main/docs/research/2026-12-06-wave-c-comparisons"
            }
            target="_blank"
            rel="noopener noreferrer"
          >
            đợt 06/12/2026 trên GitHub
          </a>
          .
        </p>
      </details>
      <ABReviewEntry />
      <section className={styles.nextAction} aria-labelledby="examples-next">
        <div>
          <h2 id="examples-next">Thử với bản nháp của bạn</h2>
          <p>Dán văn bản vào trình soát hoặc lấy yêu cầu mẫu cho chatbot.</p>
        </div>
        <div className={styles.actions}>
          <Link className="button-primary" href="/check">
            Soát văn bản
          </Link>
          <Link className="button-secondary" href="/start">
            Dùng trong chatbot
          </Link>
        </div>
      </section>
    </div>
  );
}
