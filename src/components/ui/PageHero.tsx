import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro: ReactNode;
  children?: ReactNode;
  aside?: ReactNode;
};

/** Interior-page hero: broadsheet dateline, big serif headline, ruled deck. */
export function PageHero({ eyebrow, title, intro, children, aside }: Props) {
  return (
    <section className="relative">
      <div className="container-page relative grid gap-12 pt-32 pb-16 md:pt-48 md:pb-20 lg:grid-cols-12 lg:gap-10 lg:pb-24">
        <div className="lg:col-span-8">
          <p className="eyebrow dateline rise mb-7 text-burgundy">{eyebrow}</p>
          <h1 className="rise font-display text-[2.75rem] leading-[0.98] font-medium tracking-[-0.035em] text-balance md:text-6xl lg:text-[5.25rem]" style={{ "--d": "80ms" } as React.CSSProperties}>
            {title}
          </h1>
          <p className="rise mt-8 max-w-2xl border-t border-ink pt-6 text-lg leading-relaxed text-pretty text-ink/80" style={{ "--d": "160ms" } as React.CSSProperties}>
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
      <div className="container-page"><div className="rule-double" /></div>
    </section>
  );
}
