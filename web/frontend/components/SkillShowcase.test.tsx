import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, test } from "vitest";
import { SkillShowcase } from "./SkillShowcase";

test("renders first skill with its specimen and scoped install command", () => {
  render(<SkillShowcase />);

  const defaultTab = screen.getByRole("button", { name: /Viết tự nhiên hơn/ });
  expect(defaultTab).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByText(/Trong bài viết này, chúng ta sẽ cùng tìm hiểu/),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "npx skills add longhang2004/vietnamese-humanizer --skill humanizer-vi",
    ),
  ).toBeInTheDocument();
});

test("switching skills updates specimen and per-skill install command", async () => {
  const user = userEvent.setup();
  render(<SkillShowcase />);

  const translationTab = screen.getByRole("button", {
    name: /Sửa câu dịch chưa tự nhiên/,
  });
  await user.click(translationTab);

  expect(translationTab).toHaveAttribute("aria-pressed", "true");
  expect(
    screen.getByRole("button", { name: /Viết tự nhiên hơn/ }),
  ).toHaveAttribute("aria-pressed", "false");
  expect(
    screen.getByText(
      /Tính năng mới cho phép người dùng xuất báo cáo một cách nhanh chóng/,
    ),
  ).toBeInTheDocument();
  expect(
    screen.getByText(
      "npx skills add longhang2004/vietnamese-humanizer --skill translationese-cleaner-vi",
    ),
  ).toBeInTheDocument();
});
