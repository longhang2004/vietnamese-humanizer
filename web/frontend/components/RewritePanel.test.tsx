import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, test, vi } from "vitest";
import { RewritePanel } from "./RewritePanel";
import { rewriteText } from "../lib/api";

vi.mock("../lib/api", () => ({
  rewriteText: vi.fn(),
}));

beforeEach(() => {
  vi.mocked(rewriteText).mockReset();
});

test("clears a previous rewrite when the linted text changes", async () => {
  const user = userEvent.setup();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Bản viết lại của văn bản A",
    review_status: "unreviewed",
    disclaimer: "Cần tác giả duyệt",
  });

  const { rerender } = render(
    <RewritePanel originalText="Văn bản A" issueIds={["VI-HUM-L02"]} />,
  );
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  expect(
    await screen.findByText("Bản viết lại của văn bản A"),
  ).toBeInTheDocument();

  rerender(<RewritePanel originalText="Văn bản B" issueIds={["VI-GRA-L01"]} />);
  expect(
    screen.queryByText("Bản viết lại của văn bản A"),
  ).not.toBeInTheDocument();
});

test("ignores a late rewrite response after the input has changed", async () => {
  const user = userEvent.setup();
  let resolveRewrite: (value: {
    rewrite: string;
    review_status: string;
    disclaimer: string;
  }) => void = () => undefined;
  vi.mocked(rewriteText).mockImplementation(
    () =>
      new Promise((resolve) => {
        resolveRewrite = resolve;
      }),
  );

  const { rerender, container } = render(
    <RewritePanel originalText="Văn bản A" issueIds={["VI-HUM-L02"]} />,
  );
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  rerender(<RewritePanel originalText="Văn bản B" issueIds={["VI-GRA-L01"]} />);
  resolveRewrite({
    rewrite: "Bản viết lại trễ của A",
    review_status: "unreviewed",
    disclaimer: "Cần tác giả duyệt",
  });

  await Promise.resolve();
  expect(container.textContent).not.toContain("Bản viết lại trễ của A");
});

test("sends the selected voice, relationship and context", async () => {
  const user = userEvent.setup();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Bạn gửi bản nháp giúp mình.",
    output_mode: "clean_rewrite",
    comments: [],
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });
  render(<RewritePanel originalText="Vui lòng gửi bản nháp." />);
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  await user.selectOptions(screen.getByLabelText("Kênh sử dụng"), "chat");
  await user.selectOptions(
    screen.getByLabelText("Giọng mong muốn"),
    "friendly",
  );
  await user.type(
    screen.getByLabelText("Quan hệ giao tiếp"),
    "Đồng nghiệp cùng nhóm",
  );
  await user.type(screen.getByLabelText("Cách xưng hô"), "mình–bạn");
  await user.type(screen.getByLabelText("Ngữ cảnh bổ sung"), "Hạn là 15:00");
  await user.click(screen.getByRole("checkbox"));
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  expect(rewriteText).toHaveBeenCalledWith(
    "Vui lòng gửi bản nháp.",
    "humanizer-vi",
    undefined,
    {
      context: "Hạn là 15:00",
      style: expect.objectContaining({
        channel: "chat",
        register: "friendly",
        relationship: "Đồng nghiệp cùng nhóm",
        pronouns: "mình–bạn",
        reduce_hype: true,
      }),
    },
  );
});

test.each(["review_comment", "needs_author_decision"] as const)(
  "%s displays comments without offering to copy a replacement",
  async (output_mode) => {
    const user = userEvent.setup();
    vi.mocked(rewriteText).mockResolvedValue({
      rewrite: "This must never be offered as a replacement.",
      output_mode,
      comments: ["Ai là người duyệt bản nháp?"],
      review_status: "unreviewed",
      disclaimer: "Cần duyệt",
    });
    render(<RewritePanel originalText="Họ sẽ duyệt bản nháp." />);
    await user.click(
      screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
    );
    expect(
      await screen.findByText("Ai là người duyệt bản nháp?"),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: /Sao chép kết quả/i }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByText("This must never be offered as a replacement."),
    ).not.toBeInTheDocument();
  },
);

test("changing the profile invalidates an in-flight result", async () => {
  const user = userEvent.setup();
  let resolveRewrite!: (value: Awaited<ReturnType<typeof rewriteText>>) => void;
  vi.mocked(rewriteText).mockImplementation(
    () =>
      new Promise((resolve) => {
        resolveRewrite = resolve;
      }),
  );
  render(<RewritePanel originalText="Văn bản cần sửa." />);
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  await user.selectOptions(screen.getByLabelText("Loại bài viết"), "technical");
  resolveRewrite({
    rewrite: "Bản theo profile cũ",
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });
  await Promise.resolve();
  expect(screen.queryByText("Bản theo profile cũ")).not.toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  ).toBeEnabled();
});

test.each(["technical", "administrative", "social", "marketing"])(
  "selecting %s keeps explicit voice, channel and edit depth",
  async (profile) => {
    const user = userEvent.setup();
    vi.mocked(rewriteText).mockResolvedValue({
      rewrite: "Nếu mất mạng, giữ cửa sổ mở.",
      output_mode: "no_change",
      comments: [],
      review_status: "unreviewed",
      disclaimer: "Cần duyệt",
    });
    render(<RewritePanel originalText="Nếu mất mạng, giữ cửa sổ mở." />);
    await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
    await user.selectOptions(screen.getByLabelText("Kênh sử dụng"), "email");
    await user.selectOptions(
      screen.getByLabelText("Giọng mong muốn"),
      "friendly",
    );
    await user.selectOptions(
      screen.getByLabelText("Mức can thiệp"),
      "moderate",
    );
    await user.selectOptions(screen.getByLabelText("Loại bài viết"), profile);
    expect(screen.getByLabelText("Giọng mong muốn")).toHaveValue("friendly");
    expect(screen.getByLabelText("Kênh sử dụng")).toHaveValue("email");
    expect(screen.getByLabelText("Mức can thiệp")).toHaveValue("moderate");
    await user.click(
      screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
    );
    expect(rewriteText).toHaveBeenCalledWith(
      expect.any(String),
      "humanizer-vi",
      undefined,
      {
        context: "",
        style: expect.objectContaining({
          profile,
          channel: "email",
          register: "friendly",
          edit_level: "moderate",
        }),
      },
    );
    expect(await screen.findByText("Giữ nguyên văn bản:")).toBeInTheDocument();
    await user.selectOptions(
      screen.getByLabelText("Loại bài viết"),
      "business",
    );
    expect(screen.queryByText("Giữ nguyên văn bản:")).not.toBeInTheDocument();
  },
);

test("sends optional voice_sample and invalidates stale results when it changes", async () => {
  const user = userEvent.setup();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Bản sửa bám giọng mẫu.",
    output_mode: "clean_rewrite",
    comments: [],
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });

  render(<RewritePanel originalText="Vui lòng thực hiện việc kiểm tra." />);
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  const voiceField = screen.getByLabelText("Đoạn mẫu giọng viết (tùy chọn)");
  await user.type(voiceField, "Mình vừa xem qua bản nháp sáng nay.");
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );

  expect(rewriteText).toHaveBeenCalledWith(
    "Vui lòng thực hiện việc kiểm tra.",
    "humanizer-vi",
    undefined,
    {
      context: "",
      style: expect.objectContaining({
        voice_sample: "Mình vừa xem qua bản nháp sáng nay.",
      }),
    },
  );
  expect(await screen.findByText("Bản sửa bám giọng mẫu.")).toBeInTheDocument();

  await user.type(voiceField, " Gửi bạn trước nhé.");
  expect(screen.queryByText("Bản sửa bám giọng mẫu.")).not.toBeInTheDocument();
});

test("supports selecting any skill, applying context presets, inline diff and re-checking", async () => {
  const user = userEvent.setup();
  const onApplyRewrite = vi.fn();
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Nhóm kiểm tra trực tiếp trước 15:00.",
    output_mode: "clean_rewrite",
    comments: [],
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });

  render(
    <RewritePanel
      originalText="Nhóm thực hiện việc kiểm tra trước 15:00."
      selectedSkills={["translationese-cleaner-vi"]}
      onApplyRewrite={onApplyRewrite}
    />,
  );
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  expect(screen.getByLabelText("Kỹ năng viết lại")).toHaveValue(
    "translationese-cleaner-vi",
  );

  await user.click(
    screen.getByRole("button", { name: "Trào phúng / Châm biếm" }),
  );
  expect(screen.getByLabelText("Kỹ năng viết lại")).toHaveValue("humanizer-vi");
  expect(screen.getByLabelText("Loại bài viết")).toHaveValue("social");

  await user.selectOptions(
    screen.getByLabelText("Kỹ năng viết lại"),
    "style-guide-vi",
  );
  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  expect(rewriteText).toHaveBeenCalledWith(
    "Nhóm thực hiện việc kiểm tra trước 15:00.",
    "style-guide-vi",
    undefined,
    expect.objectContaining({
      context: expect.stringContaining("Văn trào phúng"),
    }),
  );

  const diffToggle = await screen.findByRole("button", {
    name: "So sánh thay đổi",
  });
  await user.click(diffToggle);
  expect(diffToggle).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByText(/thực hiện việc/, { selector: "del" }),
  ).toBeInTheDocument();
  expect(
    screen.getByText(/trực tiếp/, { selector: "ins" }),
  ).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "Sao chép kết quả" }));
  expect(write).toHaveBeenCalledWith("Nhóm kiểm tra trực tiếp trước 15:00.");

  await user.click(screen.getByRole("button", { name: "Đưa vào ô soát tiếp" }));
  expect(onApplyRewrite).toHaveBeenCalledWith(
    "Nhóm kiểm tra trực tiếp trước 15:00.",
  );
});

test("supports Wave A/B presets and forwards protectedTerms into style.protected_terms", async () => {
  const user = userEvent.setup();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Đơn #DH-4821 gửi bù dây sạc trong 24 giờ tới.",
    output_mode: "clean_rewrite",
    comments: [],
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });

  render(
    <RewritePanel
      originalText="Chúng tôi vô cùng xin lỗi về đơn #DH-4821."
      protectedTerms={["#DH-4821", "nghen"]}
    />,
  );
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  expect(screen.getByText("#DH-4821, nghen")).toBeInTheDocument();

  await user.click(screen.getByRole("button", { name: "CSKH ngắn theo lượt" }));
  expect(screen.getByLabelText("Loại bài viết")).toHaveValue("business");
  expect(screen.getByLabelText("Kênh sử dụng")).toHaveValue("chat");

  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  expect(rewriteText).toHaveBeenCalledWith(
    "Chúng tôi vô cùng xin lỗi về đơn #DH-4821.",
    "humanizer-vi",
    undefined,
    expect.objectContaining({
      context: expect.stringContaining("Phản hồi chăm sóc khách hàng"),
      style: expect.objectContaining({
        profile: "business",
        channel: "chat",
        protected_terms: ["#DH-4821", "nghen"],
      }),
    }),
  );
});

test("supports Wave C social AI-slop preset", async () => {
  const user = userEvent.setup();
  vi.mocked(rewriteText).mockResolvedValue({
    rewrite: "Sau hai tháng nghỉ ở Đà Lạt, mình thấy dễ thở hơn.",
    output_mode: "clean_rewrite",
    comments: [],
    review_status: "unreviewed",
    disclaimer: "Cần duyệt",
  });

  render(
    <RewritePanel originalText="Có bao giờ bạn tự hỏi vì sao mình kiệt sức?" />,
  );
  await user.click(screen.getByText("Chọn giọng và ngữ cảnh (tùy chọn)"));
  await user.click(
    screen.getByRole("button", { name: "LinkedIn / Threads (gỡ khuôn AI)" }),
  );
  expect(screen.getByLabelText("Loại bài viết")).toHaveValue("social");
  expect(screen.getByLabelText("Kênh sử dụng")).toHaveValue("document");

  await user.click(
    screen.getByRole("button", { name: /Viết lại bằng Gemini/i }),
  );
  expect(rewriteText).toHaveBeenCalledWith(
    "Có bao giờ bạn tự hỏi vì sao mình kiệt sức?",
    "humanizer-vi",
    undefined,
    expect.objectContaining({
      context: expect.stringContaining("broetry"),
      style: expect.objectContaining({
        profile: "social",
        channel: "document",
      }),
    }),
  );
});
