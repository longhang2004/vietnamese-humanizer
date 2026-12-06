import downloads from "../public/downloads/manifest.json";

export const starterSkills = downloads.skills;
export const docsCheckedOn = downloads.docs_checked_on
  .split("-")
  .reverse()
  .join("/");
export const chatgptInstallUrl: string | null = downloads.chatgpt_install_url;

export type StarterSkill = (typeof starterSkills)[number];
export type Platform = "chatgpt" | "claude" | "gemini" | "other";

export const starterScenarios = [
  {
    id: "default",
    label: "Mặc định theo việc đã chọn",
    note: "",
  },
  {
    id: "spoken_script",
    label: "Kịch bản nói / Vlog / Video kiến thức",
    note: "Ngữ cảnh: Kịch bản nói để đọc thành tiếng hoặc dẫn video; giữ lượt thoại tự nhiên, câu ngắn, tránh cụm báo hiệu bài viết.",
  },
  {
    id: "banter_social",
    label: "Bài đăng mạng xã hội cợt nhả / Dí dỏm",
    note: "Ngữ cảnh: Bài đăng mạng xã hội giọng cợt nhả, dí dỏm; giữ nhịp câu đùa và dừng đúng điểm rơi, không giải thích lại.",
  },
  {
    id: "satire",
    label: "Văn trào phúng / Châm biếm",
    note: "Ngữ cảnh: Văn trào phúng, châm biếm; giữ nghịch ngữ, khen ngược và phép nhại văn phong, không giảng đạo lý.",
  },
  {
    id: "commentary_review",
    label: "Chính luận / Tản văn / Review thực chất",
    note: "Ngữ cảnh: Bài chính luận, tản văn hoặc review trải nghiệm thực; cắt kết bài khẩu hiệu đạo lý và lời khen sáo rỗng, giữ dẫn chứng cụ thể, lập trường và nhịp riêng.",
  },
  {
    id: "support_chat",
    label: "Phản hồi CSKH ngắn theo lượt",
    note: "Ngữ cảnh: Phản hồi chăm sóc khách hàng ngắn theo lượt; bỏ câu đồng cảm khuôn mẫu dài dòng, vào thẳng xử lý, mốc thời gian và bước tiếp theo.",
  },
  {
    id: "regional_social",
    label: "Bài đời thường giữ sắc thái Bắc – Trung – Nam",
    note: "Ngữ cảnh: Bài đăng ngắn đời thường; giữ nguyên tiểu từ tình thái và phương ngữ tự nhiên (nhé, nha, nghen, lận, rứa, mô, chi, đấy, cơ mà, vậy đó), chỉ gọt câu thừa.",
  },
  {
    id: "social_ai_slop",
    label: "Bài LinkedIn / Facebook / Threads (gỡ khuôn AI)",
    note: "Ngữ cảnh: Bài chia sẻ cá nhân trên LinkedIn, Facebook hoặc Threads; gộp các đoạn ngắt vụn mỗi câu một dòng (broetry), bỏ mở bài tự hỏi / kêu gọi bình luận công thức, emoji đầu dòng trang trí, dấu gạch ngang dài xếp lớp, sáo ngữ 'chữa lành' và kết bài 'ba phải', giữ đúng chi tiết và quan điểm gốc.",
  },
] as const;

export type StarterScenarioId = (typeof starterScenarios)[number]["id"];

export function starterPrompt(
  skill: StarterSkill,
  scenarioId: StarterScenarioId = "default",
): string {
  const scenario = starterScenarios.find((item) => item.id === scenarioId);
  const scenarioBlock = scenario?.note ? `\n\n${scenario.note}` : "";
  return `${downloads.quick_start}\n\n${skill.request}${scenarioBlock}\n\nThuật ngữ / quy ước cần giữ nguyên (tùy chọn — bỏ qua nếu không dùng):\n[Ví dụ: tên sản phẩm, thuật ngữ ngành, cách xưng hô — hoặc xóa mục này]\n\nĐoạn mẫu giọng viết của tôi (tùy chọn — bỏ qua nếu không dùng; chỉ học nhịp và xưng hô, không lấy dữ kiện):\n[Dán 1–2 đoạn bạn từng viết, hoặc xóa mục này]\n\nVăn bản cần biên tập:\n[Dán văn bản của bạn vào đây]`;
}

export function skillDownload(
  platform: "claude" | "gemini",
  skill: StarterSkill,
) {
  const filename = `${platform}/${skill.id}.zip`;
  const artifact = (downloads.artifacts as Record<string, { bytes: number }>)[
    filename
  ];
  return {
    href: `/downloads/${filename}`,
    size: `${Math.ceil(artifact.bytes / 1024)} KB`,
  };
}
