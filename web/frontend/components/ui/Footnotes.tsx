import { useId } from "react";
import type * as React from "react";
import { cn } from "../../lib/cn";

export interface FootnoteEntry {
  id: string;
  content: React.ReactNode;
}

interface FootnoteRefProps {
  id: string;
  index: number;
  label?: string;
}

function FootnoteRef({ id, index, label }: FootnoteRefProps) {
  return (
    <>
      {"\u00A0"}
      <a
        id={`ref-${id}`}
        href={`#fn-${id}`}
        role="doc-noteref"
        data-slot="footnote-ref"
        className="footnote-ref"
        aria-label={label ?? `Xem chú thích ${index}`}
      >
        ({index})
      </a>
    </>
  );
}

interface FootnoteListProps {
  items: FootnoteEntry[];
  title?: string;
  className?: string;
}

function FootnoteList({
  items,
  title = "Chú thích",
  className,
}: FootnoteListProps) {
  const headingId = useId();
  if (items.length === 0) return null;

  return (
    <section
      role="doc-endnotes"
      aria-labelledby={headingId}
      data-slot="footnotes"
      className={cn("footnotes-band", className)}
    >
      <h2 id={headingId} className="footnotes-title">
        {title}
      </h2>
      <ol className="footnotes-list">
        {items.map((item, index) => (
          <li
            key={item.id}
            id={`fn-${item.id}`}
            role="doc-footnote"
            data-slot="footnote-item"
          >
            <span className="footnote-marker" aria-hidden="true">
              ({index + 1})
            </span>
            <div className="footnote-body">
              {item.content}{" "}
              <a
                href={`#ref-${item.id}`}
                className="footnote-backref"
                aria-label={`Quay lại vị trí chú thích ${index + 1}`}
              >
                ↩
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export { FootnoteList, FootnoteRef };
