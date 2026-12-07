import type { Metadata } from "next";
import Link from "next/link";
import { ReadingHeader } from "../../components/ReadingLayout";
import styles from "../../components/ReadingLayout.module.css";
import { ComparisonExplorer } from "../../components/ComparisonExplorer";
import { ABReviewEntry } from "../../components/ABReview";
import {
  FootnoteList,
  FootnoteRef,
  type FootnoteEntry,
} from "../../components/ui/Footnotes";
import comparisons from "../../content/comparisons.json";
import { REPOSITORY_URL } from "../../lib/repository";

export const metadata: Metadata = {
  title: "Ví dụ biên tập",
  description:
    "12 cặp bản sửa nguyên văn qua ba đợt chạy AI. Cùng đề bài, cùng đoạn gốc, có sẵn bản ghi để đối chiếu.",
  alternates: { canonical: "/examples" },
};

const EXAMPLES_FOOTNOTES: FootnoteEntry[] = [
  {
    id: "examples-batches",
    content: (
      <>
        Gồm 3 đợt độc lập trên cùng đề bài: 6 cặp ngày 04/11/2026 (Codex, commit{" "}
        <code>845c379</code>), 4 cặp ngày 04/12/2026 cho review, chính luận,
        CSKH và giữ giọng vùng miền (research subagents, commit{" "}
        <code>7cd6cb8</code>) và 2 cặp gỡ khuôn AI mạng xã hội ngày 06/12/2026
        (research subagents, commit <code>ae2fa17</code>). Đối chiếu bản ghi và
        mã băm tại{" "}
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
          đợt 06/12/2026
        </a>
        .
      </>
    ),
  },
  {
    id: "examples-limits",
    content: (
      <>
        Toàn bộ đầu ra được đăng nguyên văn từ lúc chạy. Môi trường không lộ
        seed hay mã phiên bản chi tiết của mô hình, và các cặp này chưa có người
        đọc bản ngữ chấm điểm độc lập.
      </>
    ),
  },
];

export default function ExamplesPage() {
  return (
    <div className={styles.examples}>
      <ReadingHeader title="Hai con AI sửa cùng một bản nháp">
        Một lượt chỉ đọc đề bài, lượt kia đọc thêm bộ skill tiếng Việt.
        <FootnoteRef id="examples-batches" index={1} /> Có cặp đổi nhiều, có cặp
        chỉ sửa vài chữ.
        <FootnoteRef id="examples-limits" index={2} />
      </ReadingHeader>
      <ComparisonExplorer
        cases={comparisons.cases}
        initialId="technical"
        headingLevel={2}
      />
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
      <FootnoteList items={EXAMPLES_FOOTNOTES} />
    </div>
  );
}
