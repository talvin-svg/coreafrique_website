import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { RailHead, SectionRail } from "@/components/ui/SectionRail";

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
    <SectionRail index="03" className="border-y border-ink bg-paper">
      <Reveal>
        <RailHead eyebrow="In practice" title="Rooms we’ve stood in" />
      </Reveal>

      <div className="mt-10 grid gap-3 md:grid-cols-12 md:gap-4">
        <Reveal as="figure" className="md:col-span-7">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-auto md:h-[440px]">
            <Image src="/images/sessions/room.jpg" alt="Frank Tawiah pointing to a slide titled SWIFT Blockchain Rails during a workshop" fill sizes="(min-width: 768px) 52vw, 100vw" className="photo-grade object-cover object-[50%_40%]" />
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-3 md:col-span-5 md:grid-cols-1 md:gap-4">
          <Reveal delay={80} className="relative aspect-square overflow-hidden md:aspect-auto md:h-[212px]">
            <Image src="/images/sessions/rails-slide.jpg" alt="Frank Tawiah presenting a slide on SWIFT-integrated VASP partnerships" fill sizes="(min-width: 768px) 36vw, 50vw" className="photo-grade object-cover object-[50%_30%]" />
          </Reveal>
          <Reveal delay={140} className="relative aspect-square overflow-hidden md:aspect-auto md:h-[212px]">
            <Image src="/images/sessions/pointing.jpg" alt="Frank Tawiah answering a question from workshop participants" fill sizes="(min-width: 768px) 36vw, 50vw" className="photo-grade object-cover object-[70%_62%]" />
          </Reveal>
        </div>
      </div>
      <p className="mt-2.5 border-t border-ink pt-2.5 font-display text-[0.9375rem] text-muted italic">
        Teaching SWIFT-integrated VASP partnerships to bank staff, Accra.
      </p>

      <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-0 md:divide-x md:divide-ink lg:mt-14">
        {notes.map((n, i) => (
          <Reveal key={n.who} delay={i * 80} className={i === 0 ? "md:pr-8" : "md:pl-8"}>
            <p className="eyebrow text-burgundy">{n.what}</p>
            <h3 className="mt-3 font-display text-[1.75rem] leading-tight font-medium tracking-tight md:text-3xl">{n.who}</h3>
            <p className="mt-3 max-w-md leading-relaxed text-ink/75">{n.body}</p>
          </Reveal>
        ))}
      </div>

      <dl className="mt-14 grid border-y-[3px] border-double border-ink md:grid-cols-3 md:divide-x md:divide-line">
        {marks.map((m, i) => (
          <Reveal key={m.value} delay={i * 70} className="flex flex-col-reverse border-b border-line py-6 last:border-b-0 md:border-b-0 md:px-7 md:first:pl-0">
            <dt className="mt-2 text-sm leading-relaxed text-muted">{m.label}</dt>
            <dd className="font-display text-6xl leading-none font-medium tracking-[-0.04em] text-teal tabular-nums">{m.value}</dd>
          </Reveal>
        ))}
      </dl>
    </SectionRail>
  );
}
