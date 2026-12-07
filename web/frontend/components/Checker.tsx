"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useCapabilities } from "./CapabilityNav";
import { Editor } from "./Editor";
import { IssueList } from "./IssueList";
import { RewritePanel } from "./RewritePanel";
import { FootnoteList, FootnoteRef, type FootnoteEntry } from "./ui/Footnotes";
import { fetchPatterns, fetchSkills, lintText } from "../lib/api";
import type { LintResponse, PatternItem, SkillItem } from "../lib/types";
import styles from "./workspace.module.css";

export function Checker() {
  const capabilities = useCapabilities();
  const [skills, setSkills] = useState<SkillItem[]>([]);
  const [patterns, setPatterns] = useState<PatternItem[]>([]);
  const [draftText, setDraftText] = useState("");
  const [result, setResult] = useState<{
    response: LintResponse;
    text: string;
    skills: string[];
    protectedTerms: string[];
    requestId: number;
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [metadataUnavailable, setMetadataUnavailable] = useState(false);
  const requestGeneration = useRef(0);

  useEffect(() => {
    let active = true;
    Promise.all([fetchSkills(), fetchPatterns()])
      .then(([skillsRes, patternsRes]) => {
        if (!active) return;
        setSkills(skillsRes.skills);
        setPatterns(patternsRes.patterns);
      })
      .catch(() => {
        if (active) setMetadataUnavailable(true);
      });
    return () => {
      active = false;
      requestGeneration.current += 1;
    };
  }, []);

  const invalidateResult = () => {
    requestGeneration.current += 1;
    setResult(null);
    setErrorMsg(null);
    setLoading(false);
  };
  const handleLint = async (
    text: string,
    selectedSkills: string[],
    protectedTerms: string[] = [],
  ) => {
    const requestId = ++requestGeneration.current;
    setLoading(true);
    setErrorMsg(null);
    setResult(null);
    try {
      const response =
        protectedTerms.length > 0
          ? await lintText(text, selectedSkills, protectedTerms)
          : await lintText(text, selectedSkills);
      if (requestId !== requestGeneration.current) return;
      setResult({
        response,
        text,
        skills: selectedSkills,
        protectedTerms,
        requestId,
      });
    } catch (error: unknown) {
      if (requestId !== requestGeneration.current) return;
      setErrorMsg(
        error instanceof TypeError
          ? "Chưa kết nối được máy chủ. Bạn hãy thử lại sau."
          : error instanceof Error
            ? error.message
            : "Chưa kiểm tra được văn bản. Bạn hãy thử lại.",
      );
    } finally {
      if (requestId === requestGeneration.current) setLoading(false);
    }
  };
  const handleApplyRewrite = (nextText: string) => {
    setDraftText(nextText.slice(0, 20000));
    invalidateResult();
  };

  return (
    <div className={styles.page}>
      <header className={styles.heading}>
        <div>
          <h1>Soát văn phong tiếng Việt</h1>
          <p>
            Dán bài vào xem chỗ nào đọc hơi cấn.
            <FootnoteRef id="checker-privacy" index={1} />
          </p>
        </div>
        {capabilities.contributions && (
          <Link href="/contribute" className="text-link action-link">
            Góp mẫu văn bản
          </Link>
        )}
      </header>
      <p aria-live="polite" aria-atomic="true" className="sr-only">
        {loading
          ? "Đang kiểm tra văn bản. Vui lòng chờ kết quả."
          : result
            ? `Đã kiểm tra. Có ${result.response.summary.total} mục cần cân nhắc.`
            : ""}
      </p>
      <div className={styles.workbench}>
        <div className={styles.checkColumns}>
          <Editor
            skills={skills}
            onLint={handleLint}
            loading={loading}
            value={draftText}
            onTextChange={(nextText) => {
              setDraftText(nextText);
              invalidateResult();
            }}
            onSkillsChange={invalidateResult}
            onProtectedTermsChange={invalidateResult}
          />
          <div className={styles.review}>
            {errorMsg ? (
              <section role="alert" className={styles.resultState}>
                <div className={styles.toolbar}>
                  <h2 className={styles.danger}>Chưa kiểm tra được văn bản</h2>
                </div>
                <p>{errorMsg}</p>
                <p>
                  Đoạn bạn đang viết vẫn còn nguyên trong ô nhập. Bấm “Soát văn
                  phong” để thử lại.
                </p>
                <Link href="/start" className="text-link action-link">
                  Dùng trong chatbot
                </Link>
              </section>
            ) : loading ? (
              <section
                aria-busy="true"
                aria-label="Đang soát văn bản"
                className={styles.resultState}
              >
                <div className={styles.toolbar}>
                  <h2>Đang kiểm tra văn bản…</h2>
                </div>
                <p>Đang rà từng câu theo mấy nhóm quy tắc bạn vừa chọn.</p>
                <div aria-hidden="true" className={styles.skeleton}>
                  {[0, 1, 2].map((item) => (
                    <div key={item} className={styles.skeletonItem}>
                      <div className={styles.skeletonLine} />
                      <div className={styles.skeletonLine} />
                      <div className={styles.skeletonLine} />
                    </div>
                  ))}
                </div>
              </section>
            ) : result ? (
              <IssueList
                key={`findings-${result.requestId}`}
                summary={result.response.summary}
                issues={result.response.issues}
                patterns={patterns}
              />
            ) : (
              <section
                className={styles.resultState}
                aria-labelledby="results-title"
              >
                <div className={styles.toolbar}>
                  <h2 id="results-title">Kết quả soát văn phong</h2>
                </div>
                <div className={styles.emptyContent}>
                  <h3>Chưa có chữ nào trong ô nhập.</h3>
                  <p>
                    Dán đoạn bạn đang viết rồi bấm “Soát văn phong”. Lười gõ thì
                    bấm “Thử văn bản mẫu” xem máy nó bắt ra những gì.
                  </p>
                </div>
              </section>
            )}
            {metadataUnavailable && !errorMsg && (
              <p role="status" className={`${styles.notice} ${styles.warning}`}>
                Phần giải thích quy tắc chưa tải được.
              </p>
            )}
          </div>
        </div>
        {result && capabilities.rewrite && (
          <RewritePanel
            key={`rewrite-${result.requestId}`}
            originalText={result.text}
            issueIds={result.response.issues.map((issue) => issue.pattern_id)}
            selectedSkills={result.skills}
            protectedTerms={result.protectedTerms}
            onApplyRewrite={handleApplyRewrite}
          />
        )}
      </div>
      <FootnoteList
        items={
          [
            {
              id: "checker-privacy",
              content: (
                <>
                  Trình soát xử lý văn bản cho phiên hiện tại và không lưu vào
                  cơ sở dữ liệu; quyết định sửa hay giữ nguyên luôn nằm ở bạn.
                  Xem{" "}
                  <Link href="/privacy" className="text-link">
                    Quyền riêng tư
                  </Link>
                  .
                </>
              ),
            },
          ] satisfies FootnoteEntry[]
        }
      />
    </div>
  );
}
