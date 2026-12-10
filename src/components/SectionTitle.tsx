import type { ReactNode } from "react";

export function SectionTitle({ kicker, title, children }: { kicker: string; title: string; children?: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="mb-2 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-primary">
        <span className="h-px w-10 bg-primary" />{kicker}
      </p>
      <h2 className="text-4xl leading-none md:text-6xl">{title}</h2>
      {children ? <p className="mt-4 text-lg text-muted-foreground">{children}</p> : null}
    </div>
  );
}
