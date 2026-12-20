import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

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

export function Principles() {
  return (
    <section className="relative overflow-hidden bg-teal-deep text-ivory">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-page section-y relative grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow mb-5 text-gold-light">From the front of the room</p>
              <h2 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.02em] text-balance md:text-5xl">
                What we teach is how we advise.
              </h2>
            </Reveal>
            <Reveal delay={100} className="mt-10">
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src="/images/sessions/speaking.jpg"
                    alt="Frank Tawiah presenting on blockchain payment rails to a room of bankers"
                    fill
                    sizes="(min-width: 1024px) 38vw, 100vw"
                    className="object-cover object-[60%_45%]"
                  />
                </div>
                <figcaption className="mt-3 text-sm text-ivory/55">Workshop for bank staff on blockchain payment rails, 2026</figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        <ol className="lg:col-span-6 lg:col-start-7">
          {principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 80} className="border-t border-ivory/15 py-10 first:border-t-0 first:pt-0 lg:py-14">
              <p className="font-display text-sm text-gold-light tabular-nums">Principle 0{i + 1}</p>
              <h3 className="mt-4 font-display text-[2rem] leading-[1.1] font-light tracking-tight text-balance md:text-[2.75rem]">
                {p.title}
              </h3>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-ivory/70">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
