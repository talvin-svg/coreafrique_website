import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { Reveal } from "./Reveal";

type Props = {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  align?: "left" | "split";
  className?: string;
};

export function SectionHead({ index, eyebrow, title, intro, tone = "light", align = "left", className }: Props) {
  const dark = tone === "dark";
  return (
    <div className={cn("mb-12 lg:mb-16", align === "split" && "lg:grid lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
      <Reveal className={cn(align === "split" ? "lg:col-span-7" : "max-w-3xl")}>
        <p className={cn("eyebrow mb-5 flex items-center gap-3", dark ? "text-gold-light" : "text-burgundy")}>
          {index && <span className="font-mono tracking-normal normal-case">§ {index}</span>}
          {index && <span aria-hidden="true" className={cn("h-px w-8", dark ? "bg-gold-light/50" : "bg-ink/40")} />}
          {eyebrow}
        </p>
        <h2 className={cn("font-display text-[2.25rem] leading-[1.02] font-medium tracking-[-0.03em] text-balance md:text-5xl lg:text-[3.75rem]", dark ? "text-ivory" : "text-ink")}>
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={80} className={cn("mt-6 max-w-xl text-lg leading-relaxed text-pretty", align === "split" && "lg:col-span-5 lg:mt-0", dark ? "text-ivory/70" : "text-muted")}>
          {intro}
        </Reveal>
      )}
    </div>
  );
}
