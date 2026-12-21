import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { RailHead, SectionRail } from "@/components/ui/SectionRail";

const moments = [
  { when: "Raising", title: "Investment readiness & capital structuring", body: "Business model, pitch, model and the right mix of equity, debt or hybrid before you meet investors." },
  { when: "Entering", title: "Market entry & growth strategy", body: "Ghana and Africa market intelligence, regulatory landscape and the partners you need on the ground." },
  { when: "Valuing", title: "Financial modelling & due diligence", body: "Valuations, projections and risk assessment that stand up to scrutiny." },
  { when: "Tokenising", title: "Blockchain & digital-asset strategy", body: "Use-case assessment, tokenisation and Web3 models, with governance and compliance built in." },
];

export function Advisory() {
  return (
    <SectionRail index="04">
      <Reveal>
        <RailHead
          eyebrow="Advise my business"
          title="For the moments that move a business"
          intro="Hands-on, research-driven advice for startups, SMEs, investors and institutions in Africa’s digital economy."
          action={
            <Link href="/services/investment-advisory" className="group inline-flex items-center gap-2 font-medium underline decoration-gold underline-offset-[6px] hover:decoration-2">
              Investment advisory <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          }
        />
      </Reveal>

      <ul className="grid sm:grid-cols-2">
        {moments.map((m, i) => (
          <Reveal
            as="li"
            key={m.when}
            delay={i * 70}
            className={`border-b border-line py-8 sm:px-8 ${i % 2 === 0 ? "sm:border-r sm:pl-0" : "sm:pr-0"}`}
          >
            <p className="font-display text-[2.75rem] leading-none font-normal tracking-tight text-gold-deep italic">{m.when}</p>
            <h3 className="mt-5 font-display text-[1.375rem] leading-snug font-medium">{m.title}</h3>
            <p className="mt-2 leading-relaxed text-ink/75">{m.body}</p>
          </Reveal>
        ))}
      </ul>
    </SectionRail>
  );
}
