import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

type Props = {
  index: string;
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Broadsheet section: a sticky "§ 0N" marker on a ruled left rail, content to the right. */
export function SectionRail({ index, id, className, children }: Props) {
  return (
    <section id={id} className={cn("section-y scroll-mt-28", className)}>
      <div className="container-page grid gap-y-8 lg:grid-cols-[7.5rem_minmax(0,1fr)] lg:gap-x-10">
        <div aria-hidden="true" className="relative hidden border-r border-line lg:block">
          <div className="sticky top-32 flex flex-col items-end gap-2.5 pr-[18px]">
            <span className="eyebrow text-muted">Section</span>
            <span className="font-mono text-xs text-muted">§ {index}</span>
            <span className="absolute top-0.5 -right-1.5 size-[11px] rounded-full border-2 border-gold bg-ivory" />
          </div>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

/** Heading block for a SectionRail: title left, intro right, double rule beneath. */
export function RailHead({ eyebrow, title, intro, action }: { eyebrow: string; title: ReactNode; intro?: ReactNode; action?: ReactNode }) {
  return (
    <div className="rule-double flex flex-col gap-6 pb-7 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
      <div className="max-w-3xl">
        <p className="eyebrow mb-4 text-burgundy">{eyebrow}</p>
        <h2 className="font-display text-[2.5rem] leading-none font-medium tracking-[-0.03em] text-balance md:text-5xl lg:text-[4rem]">{title}</h2>
      </div>
      {(intro || action) && (
        <div className="max-w-md lg:pb-1">
          {intro && <p className="leading-relaxed text-pretty text-muted">{intro}</p>}
          {action && <div className="mt-4">{action}</div>}
        </div>
      )}
    </div>
  );
}
