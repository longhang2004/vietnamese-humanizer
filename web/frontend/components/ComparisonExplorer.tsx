"use client";

import { useId, useState } from "react";
import { REPOSITORY_URL } from "../lib/repository";
import { Icon } from "./Icon";

export interface ComparisonCase {
  id: string;
  topic: string;
  tone: string;
  profile: string;
  prompt: string;
  input: string;
  without: string;
  with: string;
  batchId?: string;
  recordedOn?: string;
  sourceDirectory?: string;
}

function formatRecordedDate(isoDate?: string): string {
  if (!isoDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return "04/11/2026";
  }
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

export function ComparisonExplorer({
  cases,
  initialId,
  headingLevel = 3,
}: {
  cases: ComparisonCase[];
  initialId?: string;
  headingLevel?: 2 | 3;
}) {
  const topicId = useId();
  const OutputHeading = headingLevel === 2 ? "h2" : "h3";
  const SourceHeading = headingLevel === 2 ? "h3" : "h4";
  const [selectedId, setSelectedId] = useState(initialId ?? cases[0].id);
  const selected = cases.find((item) => item.id === selectedId) ?? cases[0];
  const index = cases.indexOf(selected);
  return (
    <div className="comparison-explorer">
      <div className="comparison-chrome">
        <div className="comparison-chrome-left">
          <span className="window-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <div className="comparison-select">
            <label htmlFor={topicId} className="sr-only">
              Chọn chủ đề
            </label>
            <select
              className="field"
              id={topicId}
              value={selected.id}
              onChange={(event) => setSelectedId(event.target.value)}
            >
              {cases.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.topic}
                </option>
              ))}
            </select>
          </div>
          <p className="comparison-tone">{selected.tone}</p>
        </div>
        <div className="comparison-stepper">
          <span>
            {index + 1} / {cases.length}
          </span>
          <button
            type="button"
            className="button-icon"
            aria-label="Chủ đề trước"
            onClick={() =>
              setSelectedId(cases[(index + cases.length - 1) % cases.length].id)
            }
          >
            <Icon name="arrow" className="rotate-180" />
          </button>
          <button
            type="button"
            className="button-icon"
            aria-label="Chủ đề tiếp theo"
            onClick={() => setSelectedId(cases[(index + 1) % cases.length].id)}
          >
            <Icon name="arrow" />
          </button>
        </div>
      </div>
      <div
        className="comparison-topics"
        role="group"
        aria-label="Chuyển nhanh chủ đề"
      >
        {cases.map((item) => (
          <button
            key={item.id}
            type="button"
            className="topic-chip"
            aria-pressed={item.id === selected.id}
            onClick={() => setSelectedId(item.id)}
          >
            {item.topic}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        {selected.topic}. Chủ đề {index + 1} trong {cases.length}.
      </p>
      <div key={selected.id} className="comparison-columns panel-swap">
        <section
          className="comparison-output"
          aria-label="Kết quả AI không dùng skill"
        >
          <OutputHeading className="comparison-output-heading">
            AI không dùng skill
          </OutputHeading>
          <p>{selected.without}</p>
        </section>
        <section
          className="comparison-output guided-output"
          aria-label="Kết quả AI dùng skill"
        >
          <OutputHeading className="comparison-output-heading">
            <Icon name="book" width="17" height="17" />
            AI dùng skill
          </OutputHeading>
          <p>{selected.with}</p>
        </section>
      </div>
      <details className="comparison-source" key={`source-${selected.id}`}>
        <summary>Xem đề bài và đoạn gốc</summary>
        <div className="source-content">
          <SourceHeading className="source-heading">
            Yêu cầu chung
          </SourceHeading>
          <p>{selected.prompt}</p>
          <SourceHeading className="source-heading">Đoạn gốc</SourceHeading>
          <p className="whitespace-pre-wrap">{selected.input}</p>
        </div>
      </details>
      <div className="comparison-provenance">
        <p>
          Kết quả nguyên văn từ các lượt chạy AI ngày{" "}
          {formatRecordedDate(selected.recordedOn)}.
        </p>
        <a
          href={`${REPOSITORY_URL}/tree/main/${selected.sourceDirectory ?? "docs/research/2026-11-04-web-comparisons"}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          Xem bản ghi trên GitHub{" "}
          <Icon name="external" width="14" height="14" />
        </a>
      </div>
    </div>
  );
}
