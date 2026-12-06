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
    "Đọc nguyên văn 12 cặp bản sửa qua ba đợt chạy AI. Cùng đề bài, cùng đoạn gốc, có đủ bản ghi để bạn tự đối chiếu.",
  alternates: { canonical: "/examples" },
};

export default function ExamplesPage() {
  return (
    <div className={styles.examples}>
      <ReadingHeader title="Đọc skill xong, AI viết khác chỗ nào?">
        Cùng một bản nháp, hai lượt AI ra tay. Một lượt có đọc thêm bộ hướng dẫn
        tiếng Việt. Mười hai ca dưới đây đăng nguyên văn — cả chỗ gọn hẳn lẫn
        chỗ chỉ khác vài chữ.
      </ReadingHeader>
      <ComparisonExplorer
        cases={comparisons.cases}
        initialId="technical"
        headingLevel={2}
      />
      <details className={styles.methodology}>
        <summary>12 cặp này lấy ở đâu ra?</summary>
        <p>
          Toàn bộ ví dụ đến từ ba đợt chạy độc lập trên cùng đề bài: 6 cặp ngày
          04/11/2026 (hai agent Codex, lượt dùng skill đọc tại commit{" "}
          <code>845c379</code>), 4 cặp ngày 04/12/2026 cho review, chính luận,
          CSKH và giữ giọng vùng miền (hai subagent research, lượt dùng skill
          đọc tại commit <code>7cd6cb8</code>) và 2 cặp gỡ khuôn AI mạng xã hội
          ngày 06/12/2026 (hai subagent research, lượt dùng skill đọc tại commit{" "}
          <code>ae2fa17</code>). Không có câu nào được sửa tay sau khi chạy.
        </p>
        <p>
          Cả hai lượt trong mỗi đợt đều nhận cùng đề bài và bản nháp. Hệ thống
          không lộ seed hay mã phiên bản chi tiết của mô hình, và các cặp này
          chưa qua người đọc bản ngữ chấm điểm độc lập.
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
          <h2 id="examples-next">Thử luôn lên bản nháp của bạn</h2>
          <p>
            Quăng đoạn đang viết vào trình soát, hoặc lấy yêu cầu mẫu ném qua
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
