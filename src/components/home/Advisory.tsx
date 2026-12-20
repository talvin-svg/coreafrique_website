import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { button } from "@/lib/utils/button";

const moments = [
  { when: "Raising", title: "Investment readiness & capital structuring", body: "Business model, pitch, model and the right mix of equity, debt or hybrid before you meet investors." },
  { when: "Entering", title: "Market entry & growth strategy", body: "Ghana and Africa market intelligence, regulatory landscape and the partners you need on the ground." },
  { when: "Valuing", title: "Financial modelling & due diligence", body: "Valuations, projections and risk assessment that stand up to scrutiny." },
  { when: "Tokenising", title: "Blockchain & digital-asset strategy", body: "Use-case assessment, tokenisation and Web3 models, with governance and compliance built in." },
];

export function Advisory() {
  return (
    <section className="section-y">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="eyebrow mb-5 text-gold-deep">Door 02 · Advise my business</p>
            <h2 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.02em] text-balance md:text-5xl">
              For the moments that move a business
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              Hands-on, research-driven advice for startups, SMEs, investors and institutions in Africa&apos;s digital economy.
            </p>
            <Link href="/services/investment-advisory" className={button("primary", "lg", "mt-8")}>
              Investment advisory <Arrow />
            </Link>
          </div>
        </Reveal>

        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {moments.map((m, i) => (
            <Reveal as="li" key={m.when} delay={i * 70} className="flex flex-col rounded-3xl border border-line bg-paper p-7 transition-colors hover:border-line-strong md:p-8">
              <p className="font-display text-4xl font-light tracking-tight text-gold-deep italic md:text-5xl">{m.when}</p>
              <h3 className="mt-8 text-lg font-semibold leading-snug">{m.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{m.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
