import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { programmes } from "@/lib/data/programmes";
import { cn } from "@/lib/utils/cn";

const levelStyle: Record<string, string> = {
  Foundation: "border-teal/25 text-teal",
  Practitioner: "border-gold/50 text-gold-deep",
  Executive: "border-burgundy/30 text-burgundy",
  Open: "border-line-strong text-muted",
};

export function Programmes() {
  return (
    <section id="programmes" className="section-y scroll-mt-20">
      <div className="container-page">
        <div className="mb-12 flex flex-col gap-6 lg:mb-16 lg:flex-row lg:items-end lg:justify-between">
          <Reveal className="max-w-2xl">
            <p className="eyebrow mb-5 text-gold-deep">Door 01 · Train my team</p>
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.02em] text-balance md:text-5xl lg:text-[3.5rem]">
              The programme catalogue
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              From first principles to boardroom strategy. Every programme can be run in person or online, and tailored to your organisation.
            </p>
          </Reveal>
          <Reveal delay={80}>
            <Link href="/contact" className="group inline-flex items-center gap-2 font-medium underline decoration-gold underline-offset-[6px] hover:decoration-2">
              Request a programme <Arrow />
            </Link>
          </Reveal>
        </div>

        <ol className="border-b border-ink/15">
          {programmes.map((p, i) => (
            <Reveal as="li" key={p.code} delay={i * 50} className="border-t border-ink/15">
              <Link
                href="/contact"
                className="group grid gap-x-8 gap-y-4 py-8 transition-colors hover:bg-paper md:grid-cols-[6.5rem_minmax(0,1fr)_minmax(0,1fr)_2.5rem] md:px-4 md:py-9"
              >
                <div className="flex items-center gap-3 md:flex-col md:items-start md:gap-3">
                  <span className="font-mono text-sm text-ink/60">{p.code}</span>
                  <span className={cn("rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.08em] uppercase", levelStyle[p.level])}>
                    {p.level}
                  </span>
                </div>
                <div>
                  <h3 className="font-display text-2xl leading-tight font-light tracking-tight transition-colors group-hover:text-teal md:text-[1.875rem]">
                    {p.title}
                  </h3>
                  <dl className="mt-3 space-y-1 text-sm">
                    <div className="flex gap-2"><dt className="text-subtle">Format</dt><dd className="text-ink/80">{p.format}</dd></div>
                    <div className="flex gap-2"><dt className="text-subtle">For</dt><dd className="text-ink/80">{p.audience}</dd></div>
                  </dl>
                </div>
                <ul className="grid content-start gap-x-6 gap-y-1.5 text-[15px] text-muted sm:grid-cols-2 md:pt-1.5">
                  {p.covers.map((c) => (
                    <li key={c} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-gold" />
                      {c}
                    </li>
                  ))}
                </ul>
                <span className="hidden size-10 place-items-center self-center rounded-full border border-line-strong transition-colors group-hover:border-teal group-hover:bg-teal group-hover:text-ivory md:grid">
                  <Arrow />
                  <span className="sr-only">Request {p.title}</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
