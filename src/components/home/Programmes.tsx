import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { RailHead, SectionRail } from "@/components/ui/SectionRail";
import { programmes } from "@/lib/data/programmes";
import { cn } from "@/lib/utils/cn";

const levelStyle: Record<string, string> = {
  Foundation: "text-teal",
  Practitioner: "text-gold-deep",
  Executive: "text-burgundy",
  Open: "text-muted",
};

const cols = "md:grid-cols-[5rem_minmax(0,1.35fr)_7.5rem_minmax(0,1fr)_minmax(0,1.35fr)_1.5rem]";

export function Programmes() {
  return (
    <SectionRail index="02" id="programmes">
      <Reveal>
        <RailHead
          eyebrow="Train my team"
          title="The programme catalogue"
          intro="From first principles to boardroom strategy. Request any programme for your team, tailored to your organisation."
        />
      </Reveal>

      <div aria-hidden="true" className={cn("eyebrow hidden gap-x-5 border-b border-ink py-3.5 text-muted md:grid", cols)}>
        <span>Code</span>
        <span>Programme</span>
        <span>Level</span>
        <span>For</span>
        <span>Covers</span>
        <span />
      </div>

      <ol>
        {programmes.map((p, i) => (
          <Reveal as="li" key={p.code} delay={i * 50} className="border-b border-line">
            <Link
              href="/contact"
              className={cn("group grid gap-x-5 gap-y-2 py-6 transition-colors hover:bg-gold/[0.07] md:py-6", cols)}
            >
              <span className="font-mono text-[0.8125rem] text-muted md:pt-1.5">{p.code}</span>
              <h3 className="font-display text-2xl leading-[1.15] font-medium tracking-tight transition-colors group-hover:text-teal">
                {p.title}
              </h3>
              <span className="md:pt-1.5">
                <span className={cn("inline-block border border-current px-2 py-1 text-[0.65625rem] leading-none font-semibold tracking-[0.12em] uppercase", levelStyle[p.level])}>
                  {p.level === "Open" ? "Public" : p.level}
                </span>
              </span>
              <span className="text-[0.9375rem] text-ink/80 md:pt-1">
                <span className="text-subtle md:hidden">For: </span>
                {p.audience}
              </span>
              <span className="text-[0.9375rem] leading-relaxed text-ink/70 md:pt-1">{p.covers.join(" · ")}</span>
              <span aria-hidden="true" className="hidden text-xl transition-transform duration-200 group-hover:translate-x-1 md:block md:pt-0.5">→</span>
              <span className="sr-only">Request {p.title}</span>
            </Link>
          </Reveal>
        ))}
      </ol>

      <p className="mt-6 text-sm text-muted">
        Not sure which fits?{" "}
        <Link href="/contact" className="text-ink underline decoration-gold underline-offset-4 hover:decoration-2">
          Tell us who needs to learn
        </Link>{" "}
        and we’ll suggest a programme.
      </p>
    </SectionRail>
  );
}
