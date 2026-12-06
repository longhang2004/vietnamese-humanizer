import type { Metadata } from "next";
import { GettingStarted } from "../../components/GettingStarted";
import { InstallCommand } from "../../components/InstallCommand";

export const metadata: Metadata = {
  title: "Dùng trong chatbot",
  description:
    "Gắn bộ biên tập tiếng Việt vào ChatGPT, Claude, Gemini hay chatbot nào bạn đang mở. Tải gói ZIP hoặc chép sẵn yêu cầu mẫu.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <>
      <GettingStarted />
      <section className="start-cli-band" aria-labelledby="start-cli-title">
        <div className="start-cli-copy">
          <h2 id="start-cli-title">Đang xài AI agent trên terminal?</h2>
          <p>
            Cài thẳng vào Cursor, Claude Code, Codex, Antigravity hay Windsurf
            bằng đúng một dòng <code>npx skills</code>, khỏi phải copy-paste.
          </p>
        </div>
        <InstallCommand allowSkillSelect />
      </section>
    </>
  );
}
