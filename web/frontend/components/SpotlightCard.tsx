"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

export interface SpotlightCardProps {
  as?: "div" | "article" | "section";
  className?: string;
  children: ReactNode;
}

export function SpotlightCard({
  as: Tag = "div",
  className = "",
  children,
}: SpotlightCardProps) {
  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    if (event.pointerType === "touch") return;
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    target.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  const initialStyle = {
    "--spot-x": "50%",
    "--spot-y": "0%",
  } as CSSProperties;

  return (
    <Tag
      className={`spotlight-card ${className}`.trim()}
      style={initialStyle}
      onPointerMove={handlePointerMove}
    >
      {children}
    </Tag>
  );
}
