import React, { useState } from "react";
import type { SkillItem } from "../lib/types";
import { starterSkills } from "../lib/onboarding";
import styles from "./workspace.module.css";

interface EditorProps {
  skills: SkillItem[];
  onLint: (
    text: string,
    selectedSkills: string[],
    protectedTerms?: string[],
  ) => void;
  loading: boolean;
  value?: string;
  onTextChange?: (text: string) => void;
  onSkillsChange?: () => void;
  onProtectedTermsChange?: () => void;
}

const DEFAULT_SKILLS: SkillItem[] = starterSkills.map((skill) => ({
  id: skill.id,
  name: skill.title,
  when_to_use: skill.summary,
  when_not_to_use: "",
}));
const SAMPLE_TEXT = `Trong bối cảnh không ngừng phát triển, doanh nghiệp cần đổi mới. Trong bối cảnh không ngừng phát triển, thị trường yêu cầu linh hoạt. Việc thực hiện công tác kiểm tra được tổ chức bởi ban chỉ đạo nhằm nâng cao năng lực cạnh tranh.`;
const QUICK_SAMPLES: { id: string; label: string; text: string }[] = [
  {
    id: "work",
    label: "Hành chính / công việc",
    text: SAMPLE_TEXT,
  },
  {
    id: "review",
    label: "Review sản phẩm",
    text: `Tai nghe này thực sự là một kiệt tác đáng đồng tiền bát gạo sau hai tháng dùng thử. Pin trụ được gần 28 tiếng mỗi lần sạc, đệm tai êm nhưng hơi bí khi đeo lâu. Tóm lại, trong thế giới âm thanh hiện nay, chúng ta hãy là những người tiêu dùng thông thái.`,
  },
  {
    id: "support",
    label: "Phản hồi CSKH",
    text: `Chúng tôi vô cùng xin lỗi vì sự bất tiện không đáng có này mà quý khách đã phải trải qua với đơn hàng #DH-4821. Nhóm kho đang gửi bù dây sạc miễn phí trong 24 giờ tới. Cảm ơn quý khách đã luôn tin tưởng và đồng hành cùng chúng tôi!`,
  },
  {
    id: "regional",
    label: "Giữ giọng Nam",
    text: `Mưa đầu mùa rơi lất phất ngoài hiên vậy đó. Tiệm hẻm bên này vắng khách lắm nghen, ngồi nghe tiếng mưa cả buổi luôn lận.`,
  },
  {
    id: "social_slop",
    label: "Bài mạng xã hội (khuôn AI)",
    text: `Có bao giờ bạn tự hỏi vì sao mình làm mãi vẫn thấy kiệt sức?\n\nMình từng cố chạy theo đủ mọi mục tiêu lớn.\n\nSau hai tháng nghỉ ở Đà Lạt, mình học cách vỗ về đứa trẻ bên trong.\n\nThành công không phải là làm nhiều nhất — mà là biết dừng đúng lúc — để giữ nhịp làm việc bền hơn.\n\n🚀 Ngủ đủ 7 tiếng mỗi ngày\n✨ Giới hạn lịch họp buổi sáng\n🔥 Dành 1 tiếng cuối ngày rà lại việc tồn\n\nCòn bạn thì sao? Chia sẻ bên dưới nhé!`,
  },
];

function parseProtectedTerms(raw: string): string[] {
  const seen = new Set<string>();
  const terms: string[] = [];
  for (const part of raw.split(/[\n,]+/)) {
    const cleaned = part.trim().slice(0, 100);
    if (!cleaned || seen.has(cleaned)) continue;
    seen.add(cleaned);
    terms.push(cleaned);
    if (terms.length >= 50) break;
  }
  return terms;
}

export const Editor: React.FC<EditorProps> = ({
  skills,
  onLint,
  loading,
  value,
  onTextChange,
  onSkillsChange,
  onProtectedTermsChange,
}) => {
  const [uncontrolledText, setUncontrolledText] = useState("");
  const text = value !== undefined ? value : uncontrolledText;
  const [protectedInput, setProtectedInput] = useState("");
  const [extrasOpen, setExtrasOpen] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState([
    "humanizer-vi",
    "translationese-cleaner-vi",
    "grammar-checker-vi",
    "style-guide-vi",
  ]);
  const activeSkills = DEFAULT_SKILLS.map(
    (fallback) => skills.find((skill) => skill.id === fallback.id) ?? fallback,
  );
  const protectedTerms = parseProtectedTerms(protectedInput);
  const updateText = (nextValue: string) => {
    const nextText = nextValue.slice(0, 20000);
    if (value === undefined) {
      setUncontrolledText(nextText);
    }
    onTextChange?.(nextText);
  };
  const handleToggleSkill = (skillId: string) => {
    setSelectedSkills((current) =>
      current.includes(skillId)
        ? current.filter((id) => id !== skillId)
        : [...current, skillId],
    );
    onSkillsChange?.();
  };
  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (loading || !text.trim() || selectedSkills.length === 0) return;
    if (protectedTerms.length > 0) {
      onLint(text, selectedSkills, protectedTerms);
    } else {
      onLint(text, selectedSkills);
    }
  };

  return (
    <form onSubmit={handleSubmit} autoComplete="off" className={styles.source}>
      <div className={styles.toolbar}>
        <h2>
          <label htmlFor="editor-input">Văn bản cần soát</label>
        </h2>
        <div className={styles.textActions}>
          {text.length > 0 && (
            <button
              type="button"
              onClick={() => updateText("")}
              className="text-link"
            >
              Xóa văn bản
            </button>
          )}
          <button
            type="button"
            onClick={() => updateText(SAMPLE_TEXT)}
            className="text-link"
          >
            Thử văn bản mẫu
          </button>
        </div>
      </div>
      <textarea
        id="editor-input"
        rows={12}
        maxLength={20000}
        value={text}
        onChange={(event) => updateText(event.target.value)}
        aria-describedby="editor-count"
        placeholder="Dán hoặc gõ đoạn tiếng Việt cần soát vào đây…"
        className={`field ${styles.editor}`}
      />
      <div id="editor-count" className={styles.meta}>
        <span>{text.length.toLocaleString("vi-VN")} / 20.000 ký tự</span>
        <span>
          {text.trim()
            ? text.trim().split(/\s+/).length.toLocaleString("vi-VN")
            : 0}{" "}
          từ
        </span>
        {text.length >= 20000 && (
          <span className={styles.limit}>Đã đạt giới hạn 20.000 ký tự.</span>
        )}
      </div>
      <details className={styles.options}>
        <summary>
          <span>Nhóm kiểm tra</span>
          <span className={styles.optionCount}>
            {selectedSkills.length}/{activeSkills.length} đang bật
          </span>
        </summary>
        <fieldset>
          <legend className="sr-only">Bạn muốn kiểm tra gì?</legend>
          <div className={styles.optionGrid}>
            {activeSkills.map((skill) => {
              const copy = starterSkills.find((item) => item.id === skill.id);
              return (
                <label key={skill.id} className={styles.checkOption}>
                  <input
                    type="checkbox"
                    name="skills"
                    value={skill.id}
                    checked={selectedSkills.includes(skill.id)}
                    onChange={() => handleToggleSkill(skill.id)}
                  />
                  <span>
                    <strong>{copy?.title ?? skill.name}</strong>
                    <small>{copy?.summary ?? skill.when_to_use}</small>
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </details>
      <details
        className={styles.options}
        onToggle={(event) => setExtrasOpen(event.currentTarget.open)}
      >
        <summary>
          <span>Mẫu thử &amp; từ cần giữ (tùy chọn)</span>
          {protectedTerms.length > 0 && (
            <span className={styles.optionCount}>
              {protectedTerms.length} cụm giữ
            </span>
          )}
        </summary>
        <div className={styles.editorExtras} hidden={!extrasOpen}>
          <div className={styles.formField}>
            <span>Thử nhanh tình huống</span>
            <div className={styles.presetRow}>
              {QUICK_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => updateText(sample.text)}
                  className={styles.filter}
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.formField}>
            <label htmlFor="protected-terms">Từ ngữ cần giữ nguyên</label>
            <input
              id="protected-terms"
              type="text"
              value={protectedInput}
              onChange={(event) => {
                setProtectedInput(event.target.value);
                onProtectedTermsChange?.();
              }}
              aria-describedby="protected-terms-hint"
              placeholder="Ví dụ: Nhập CSV, #DH-4821, nghen, rứa (cách nhau bằng dấu phẩy)"
              className="field"
            />
            <p id="protected-terms-hint" className={styles.hint}>
              Mấy cụm bạn gõ ở đây sẽ được giữ nguyên, máy soát lẫn AI viết lại
              không đụng tới.
            </p>
          </div>
        </div>
      </details>
      <div className={styles.submitRow}>
        {selectedSkills.length === 0 && (
          <p className={styles.warning}>
            Bật ít nhất một nhóm kiểm tra đã, tắt hết thì máy biết soi gì.
          </p>
        )}
        <button
          type="submit"
          disabled={loading || !text.trim() || selectedSkills.length === 0}
          className={`button-primary ${styles.editorSubmit}`}
        >
          {loading ? "Đang kiểm tra…" : "Soát văn phong"}
        </button>
      </div>
    </form>
  );
};
