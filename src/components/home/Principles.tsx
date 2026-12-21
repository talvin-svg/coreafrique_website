import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { RailHead, SectionRail } from "@/components/ui/SectionRail";

const principles = [
  {
    title: "Connect to it. Don’t replace it.",
    body: "The global payment rails already move more than $150 trillion a year. The fastest way for a bank to offer stablecoin or tokenised-fund services is a compliant bridge to the systems it already trusts, not a rebuild.",
  },
  {
    title: "Compliance and trust come first.",
    body: "Every product we help design sits inside Ghana’s VASP framework, not around it. Regulators, boards and customers need to trust a new rail before anyone will use it.",
  },
  {
    title: "Understanding before adoption.",
    body: "Teams adopt what they understand. We teach the mechanics, the risks and the scams plainly, so decisions about digital assets are made with clear eyes.",
  },
];

const numerals = ["I", "II", "III"];

export function Principles() {
  return (
    <SectionRail index="01">
      <Reveal>
        <RailHead
          eyebrow="From the front of the room"
          title="What we teach is how we advise."
          intro="Three positions run through every workshop we give and every mandate we take."
        />
      </Reveal>

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
        <Reveal as="figure" className="lg:col-span-5">
          <div className="relative aspect-[4/3] overflow-hidden bg-teal-deep lg:aspect-[4/5]">
            <Image
              src="/images/sessions/speaking.jpg"
              alt="Frank Tawiah presenting on blockchain payment rails to a room of bankers"
              fill
              sizes="(min-width: 1024px) 34vw, 100vw"
              className="photo-grade object-cover object-[60%_45%]"
            />
          </div>
          <figcaption className="mt-2.5 border-t border-ink pt-2.5 font-display text-[0.9375rem] text-muted italic">
            Workshop for bank staff on blockchain payment rails, 2026.
          </figcaption>
        </Reveal>

        <ol className="lg:col-span-7">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="grid gap-x-6 border-b border-line py-7 first:pt-0 last:border-b-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
              <span className="font-display text-xl text-gold-deep italic">{numerals[i]}.</span>
              <div>
                <h3 className="font-display text-[1.875rem] leading-[1.1] font-medium tracking-tight text-balance md:text-[2.25rem]">{p.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-ink/75">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </SectionRail>
  );
}
