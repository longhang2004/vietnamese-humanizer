import type * as React from "react";
import { cn } from "../../lib/cn";

type SurfaceTag = "div" | "article" | "section";

interface SurfaceCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: SurfaceTag;
  variant?: "default" | "featured";
}

function SurfaceCard({
  as: Tag = "div",
  variant = "default",
  className,
  children,
  ...props
}: SurfaceCardProps) {
  return (
    <Tag
      data-slot="card"
      data-variant={variant}
      className={cn(
        "v2-card",
        variant === "featured" && "v2-card--featured",
        className,
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}

function SurfaceCardHeader({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("v2-card-header", className)}
      {...props}
    />
  );
}

function SurfaceCardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("v2-card-title", className)}
      {...props}
    />
  );
}

function SurfaceCardDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("v2-card-description", className)}
      {...props}
    />
  );
}

function SurfaceCardContent({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("v2-card-content", className)}
      {...props}
    />
  );
}

function SurfaceCardFooter({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("v2-card-footer", className)}
      {...props}
    />
  );
}

export {
  SurfaceCard,
  SurfaceCardContent,
  SurfaceCardDescription,
  SurfaceCardFooter,
  SurfaceCardHeader,
  SurfaceCardTitle,
};
