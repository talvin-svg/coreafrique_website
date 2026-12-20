import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";

const notes = [
  {
    who: "A professional banking body",
    what: "In-person workshop · Blockchain Rails for Banks",
    body: "Bank staff worked through how SWIFT-connected partnerships with licensed providers let banks offer stablecoin transfers and tokenised funds without overhauling core systems.",
  },
  {
    who: "A virtual-assets summit, Accra",
    what: "Delegate · 2026",
    body: "Part of the conversation as Ghana’s virtual-asset rules move from framework to practice, alongside regulators, banks and providers.",
  },
];

const marks = [
  { value: "2008", label: "Led Ghana’s first web-based secondary-market pilot for Treasury bills and bonds" },
  { value: "14+", label: "Years in financial markets, advisory and teaching" },
  { value: "8+", label: "Years working in blockchain and digital assets" },
];

export function Proof() {
  return (
    <section className="section-y border-y border-line bg-paper">
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl lg:mb-16">
          <p className="eyebrow mb-5 text-gold-deep">In practice</p>
          <h2 className="font-display text-4xl leading-[1.05] font-light tracking-[-0.02em] text-balance md:text-5xl lg:text-[3.5rem]">
            Rooms we&apos;ve stood in
          </h2>
        </Reveal>

        {/* Photo mosaic */}
        <div className="grid gap-3 md:grid-cols-12 md:gap-4">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-3xl md:col-span-7 md:aspect-auto md:min-h-[460px]">
            <Image src="/images/sessions/room.jpg" alt="Frank Tawiah pointing to a slide titled SWIFT Blockchain Rails during a workshop" fill sizes="(min-width: 768px) 58vw, 100vw" className="object-cover object-[50%_40%]" />
          </Reveal>
          <div className="grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1 md:gap-4">
            <Reveal delay={80} className="relative aspect-square overflow-hidden rounded-3xl md:aspect-[16/10]">
              <Image src="/images/sessions/rails-slide.jpg" alt="Frank Tawiah presenting a slide on SWIFT-integrated VASP partnerships" fill sizes="(min-width: 768px) 40vw, 50vw" className="object-cover object-[50%_30%]" />
            </Reveal>
            <Reveal delay={140} className="relative aspect-square overflow-hidden rounded-3xl md:aspect-[16/10]">
              <Image src="/images/sessions/pointing.jpg" alt="Frank Tawiah answering a question from workshop participants" fill sizes="(min-width: 768px) 40vw, 50vw" className="object-cover object-[70%_62%]" />
            </Reveal>
          </div>
        </div>

        {/* Case notes */}
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:mt-16">
          {notes.map((n, i) => (
            <Reveal key={n.who} delay={i * 80} className="border-t-2 border-ink pt-6">
              <p className="eyebrow text-gold-deep">{n.what}</p>
              <h3 className="mt-3 font-display text-2xl font-light tracking-tight md:text-3xl">{n.who}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-muted">{n.body}</p>
            </Reveal>
          ))}
        </div>

        {/* Track record */}
        <dl className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-3">
          {marks.map((m, i) => (
            <Reveal key={m.value} delay={i * 70} className="flex flex-col-reverse bg-ivory p-7 md:p-8">
              <dt className="mt-3 text-sm leading-relaxed text-muted">{m.label}</dt>
              <dd className="font-display text-6xl leading-none font-extralight tracking-[-0.04em] text-teal tabular-nums">{m.value}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
