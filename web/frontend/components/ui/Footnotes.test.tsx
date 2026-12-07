import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { FootnoteList, FootnoteRef } from "./Footnotes";

test("renders accessible DPUB-ARIA footnote references and back-links", () => {
  render(
    <div>
      <p>
        Kiểm tra 63 quy tắc trên trình duyệt.
        <FootnoteRef id="scope" index={1} />
      </p>
      <FootnoteList
        items={[
          {
            id: "scope",
            content: "Chỉ soát câu chữ, không chấm phần trăm AI.",
          },
        ]}
      />
    </div>,
  );

  const refLink = screen.getByRole("doc-noteref", { name: "Xem chú thích 1" });
  expect(refLink).toHaveAttribute("id", "ref-scope");
  expect(refLink).toHaveAttribute("href", "#fn-scope");
  expect(refLink).toHaveTextContent("(1)");

  const endnotes = screen.getByRole("doc-endnotes", { name: "Chú thích" });
  expect(endnotes).toHaveAttribute("data-slot", "footnotes");

  const item = screen.getByRole("doc-footnote");
  expect(item).toHaveAttribute("id", "fn-scope");
  expect(item).toHaveTextContent("Chỉ soát câu chữ, không chấm phần trăm AI.");

  const backLink = screen.getByRole("link", {
    name: "Quay lại vị trí chú thích 1",
  });
  expect(backLink).toHaveAttribute("href", "#ref-scope");
});
