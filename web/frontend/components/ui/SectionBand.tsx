import type * as React from "react";
import { cn } from "../../lib/cn";

function SectionBand({
  className,
  children,
  ...props
}: React.ComponentProps<"section">) {
  return (
    <section
      data-slot="section-band"
      className={cn("border-grid v2-section-band", className)}
      {...props}
    >
      <div className="container-wrapper">{children}</div>
    </section>
  );
}

function SectionBandHeader({
  className,
  ...props
}: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="section-band-header"
      className={cn("v2-section-band-header", className)}
      {...props}
    />
  );
}

function SectionBandTitle({ className, ...props }: React.ComponentProps<"h2">) {
  return (
    <h2
      data-slot="section-band-title"
      className={cn("v2-section-band-title", className)}
      {...props}
    />
  );
}

function SectionBandDescription({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="section-band-description"
      className={cn("v2-section-band-description", className)}
      {...props}
    />
  );
}

export {
  SectionBand,
  SectionBandDescription,
  SectionBandHeader,
  SectionBandTitle,
};
