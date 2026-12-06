import type { Metadata } from "next";
import { GettingStarted } from "../../components/GettingStarted";
import { InstallCommand } from "../../components/InstallCommand";

export const metadata: Metadata = {
  title: "Dùng trong chatbot",
  description:
    "Cách mang bộ skill biên tập tiếng Việt vào ChatGPT, Claude, Gemini hoặc chatbot khác. Có gói ZIP lẫn prompt mẫu.",
  alternates: { canonical: "/start" },
};

export default function StartPage() {
  return (
    <>
      <GettingStarted />
      <section className="start-cli-band" aria-labelledby="start-cli-title">
        <div className="start-cli-copy">
          <h2 id="start-cli-title">Dùng trong AI agent trên máy?</h2>
          <p>
            Cài vào Cursor, Claude Code, Codex, Antigravity hoặc Windsurf bằng
            một dòng <code>npx skills</code>.
          </p>
        </div>
        <InstallCommand allowSkillSelect />
      </section>
    </>
  );
}
