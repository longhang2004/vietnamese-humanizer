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
    "12 cặp bản sửa nguyên văn qua ba đợt chạy AI. Cùng đề bài, cùng đoạn gốc, có sẵn bản ghi để đối chiếu.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return (
    <div className={styles.examples}>
      <ReadingHeader title="Hai con AI sửa cùng một bản nháp">
        Cùng một đoạn gốc, một lượt chạy chay còn lượt kia có đọc thêm bộ skill
        tiếng Việt. Cả 12 cặp dưới đây ra sao để yên vậy, có bài đổi rõ, có bài
        chỉ sửa vài chữ.
      </ReadingHeader>
      <ComparisonExplorer
        cases={comparisons.cases}
        initialId="technical"
        headingLevel={2}
      />
      <details className={styles.methodology}>
        <summary>12 cặp này chạy kiểu gì?</summary>
        <p>
          Các cặp lấy từ ba đợt chạy độc lập trên cùng đề bài: 6 cặp ngày
          04/11/2026 (hai agent Codex, lượt dùng skill đọc tại commit{" "}
          <code>845c379</code>), 4 cặp ngày 04/12/2026 cho review, chính luận,
          CSKH và giữ giọng vùng miền (hai subagent research, lượt dùng skill
          đọc tại commit <code>7cd6cb8</code>) và 2 cặp gỡ khuôn AI mạng xã hội
          ngày 06/12/2026 (hai subagent research, lượt dùng skill đọc tại commit{" "}
          <code>ae2fa17</code>). Toàn bộ đầu ra đăng nguyên văn.
        </p>
        <p>
          Trong mỗi đợt, cả hai lượt đều nhận cùng đề bài và bản nháp. Môi
          trường chạy không lộ seed hay mã phiên bản chi tiết của mô hình, và
          các cặp này chưa có người đọc bản ngữ chấm điểm độc lập.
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
          <h2 id="examples-next">Thử luôn với bài của bạn</h2>
          <p>
            Dán đoạn đang viết vào trình soát, hoặc qua lấy prompt mẫu cho
            chatbot.
          </p>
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
