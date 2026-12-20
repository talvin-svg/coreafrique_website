import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
};

/** Interior-page hero: big serif headline on an ivory lattice. */
export function PageHero({ eyebrow, title, intro, children, aside }: Props) {
  return (
    <section className="relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="lattice pointer-events-none absolute inset-0" />
      <div className="container-page relative grid gap-12 pt-36 pb-16 md:pt-44 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-8">
          <p className="eyebrow rise mb-6 flex items-center gap-3 text-gold-deep">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-burgundy" />
            {eyebrow}
          </p>
          <h1 className="rise font-display text-[2.75rem] leading-[1.02] font-light tracking-[-0.03em] text-balance md:text-6xl lg:text-[5rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
            {title}
          </h1>
          <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-pretty text-muted md:text-xl" style={{ "--d": "160ms" } as React.CSSProperties}>
            {intro}
          </p>
          {children && (
            <div className="rise mt-10 flex flex-wrap gap-3" style={{ "--d": "240ms" } as React.CSSProperties}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="rise lg:col-span-4 lg:self-end" style={{ "--d": "300ms" } as React.CSSProperties}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
