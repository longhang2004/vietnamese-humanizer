"use client";

import { useState } from "react";
import { starterSkills } from "../lib/onboarding";
import { InstallCommand } from "./InstallCommand";
import { SpotlightCard } from "./SpotlightCard";

interface SkillSpecimen {
  before: string;
  after: string;
  note: string;
}

const SPECIMENS: Record<string, SkillSpecimen> = {
  "humanizer-vi": {
    before:
      "Trong bài viết này, chúng ta sẽ cùng tìm hiểu cách bộ nhớ đệm giảm số lần đọc lại cùng một dữ liệu.",
    after: "Bộ nhớ đệm giảm số lần ứng dụng phải đọc lại cùng một dữ liệu.",
    note: "Cắt phăng câu mở bài kiểu giáo án mẫu, giữ nguyên ý kỹ thuật.",
  },
  "translationese-cleaner-vi": {
    before:
      "Tính năng mới cho phép người dùng xuất báo cáo một cách nhanh chóng.",
    after: "Người dùng có thể xuất báo cáo nhanh nhờ tính năng mới.",
    note: "Bỏ kiểu đồ vật tự “cho phép” con người và gọt cụm dịch sát “một cách + tính từ”.",
  },
  "grammar-checker-vi": {
    before:
      "Số liệu quý 3 cho thấy tỷ lệ lỗi giảm mạnh ,tuy nhiên cần rà thêm dữ liệu đầu vào .",
    after:
      "Số liệu quý 3 cho thấy tỷ lệ lỗi giảm mạnh; tuy nhiên, cần rà thêm dữ liệu đầu vào.",
    note: "Kéo dấu phẩy, dấu chấm về đúng chỗ và ngắt mệnh đề cho đỡ hụt hơi.",
  },
  "style-guide-vi": {
    before:
      "Mình hỗ trợ bạn cập nhật cấu hình. Khi gặp lỗi, quý khách gửi ảnh chụp màn hình giúp tôi nhé.",
    after:
      "Tôi hỗ trợ bạn cập nhật cấu hình. Khi gặp lỗi, bạn gửi ảnh chụp màn hình giúp tôi.",
    note: "Chốt lại đúng một cặp xưng hô “tôi – bạn”, khỏi cảnh đầu câu gọi bạn, cuối câu gọi quý khách.",
  },
};

export function SkillShowcase() {
  const [activeId, setActiveId] = useState(starterSkills[0].id);
  const active =
    starterSkills.find((item) => item.id === activeId) ?? starterSkills[0];
  const specimen = SPECIMENS[active.id] ?? SPECIMENS["humanizer-vi"];

  return (
    <div className="skill-showcase">
      <div className="skill-rail" role="group" aria-label="Chọn bộ hướng dẫn">
        {starterSkills.map((skill) => {
          const isActive = skill.id === active.id;
          return (
            <button
              key={skill.id}
              type="button"
              className="skill-tab"
              aria-pressed={isActive}
              onClick={() => setActiveId(skill.id)}
            >
              <span className="skill-tab-title">{skill.title}</span>
              <code>{skill.id}</code>
            </button>
          );
        })}
      </div>

      <SpotlightCard className="skill-stage">
        <div key={active.id} className="skill-stage-body panel-swap">
          <div className="skill-stage-head">
            <div>
              <h3>{active.title}</h3>
              <p>{active.summary}</p>
            </div>
            <code>{active.id}</code>
          </div>

          <div className="skill-specimen-pair">
            <div className="skill-specimen">
              <span className="skill-specimen-label">Trước</span>
              <p>{specimen.before}</p>
            </div>
            <div className="skill-specimen skill-specimen--after">
              <span className="skill-specimen-label">Sau</span>
              <p>{specimen.after}</p>
            </div>
          </div>

          <p className="skill-specimen-note">{specimen.note}</p>

          <div className="skill-stage-install">
            <InstallCommand
              key={active.id}
              skillId={active.id}
              label="Cài riêng skill này"
            />
          </div>
        </div>
      </SpotlightCard>
    </div>
  );
}
