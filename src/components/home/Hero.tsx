import Image from "next/image";
import Link from "next/link";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const doors = [
  {
    num: "I.",
    href: "/services/blockchain-education",
    title: "Train my team",
    body: "Workshops and courses on blockchain, digital assets and Ghana's VASP rules.",
  },
  {
    num: "II.",
    href: "/services/investment-advisory",
    title: "Advise my business",
    body: "Capital raising, market entry, valuation and digital-asset strategy.",
  },
];

export function Hero() {
  return (
    <section>
      <div className="container-page grid gap-12 pt-32 md:pt-48 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-7">
          <p className="eyebrow dateline rise mb-7 text-burgundy">Accra — A position</p>

          <h1 className="rise font-display text-[3.25rem] leading-[0.94] font-medium tracking-[-0.035em] sm:text-7xl lg:text-[6.5rem]" style={d(80)}>
            Don’t replace the rails. <span className="mark-gold text-teal">Connect</span> to&nbsp;them.
          </h1>

          <div className="rise mt-9 grid gap-x-7 gap-y-4 border-t border-ink pt-6 text-[1.0625rem] leading-relaxed text-ink/85 sm:grid-cols-2" style={d(160)}>
            <p className="dropcap">
              More than $150 trillion a year already moves through the systems banks run today. Blockchain
              doesn’t have to replace them to be useful.
            </p>
            <p>
              We help Ghana’s institutions, businesses and professionals put it to work alongside them,
              through training that builds real understanding and advice that gets deals done.
            </p>
          </div>

          <div className="rise mt-10 grid border-y border-ink sm:grid-cols-2" style={d(240)}>
            {doors.map((door, i) => (
              <Link
                key={door.href}
                href={door.href}
                className={`group block py-6 transition-colors hover:bg-paper ${i === 0 ? "sm:pr-6" : "border-t border-ink sm:border-t-0 sm:border-l sm:pl-6"}`}
              >
                <span className="font-display text-gold-deep italic">{door.num}</span>
                <span className="mt-1.5 flex items-baseline justify-between gap-4 font-display text-[2rem] leading-tight font-medium tracking-tight">
                  {door.title}
                  <span aria-hidden="true" className="font-sans text-xl transition-transform duration-200 group-hover:translate-x-1">→</span>
                </span>
                <span className="mt-2 block text-[0.9375rem] leading-relaxed text-muted">{door.body}</span>
              </Link>
            ))}
          </div>
        </div>

        <figure className="rise lg:col-span-5" style={d(120)}>
          <div className="relative aspect-[4/5] overflow-hidden bg-teal-deep sm:aspect-[5/4] lg:aspect-[3/4]">
            <Image
              src="/images/home/frank-summit.jpg"
              alt="Frank Tawiah, CEO of Core Afrique, at a virtual-assets summit in Accra"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="photo-grade object-cover object-[30%_35%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-transparent from-55% to-teal-deep/55 mix-blend-multiply" />
          </div>
          <figcaption className="mt-2.5 border-t border-ink pt-2.5 font-display text-[0.9375rem] leading-snug text-muted italic">
            <b className="font-sans text-sm font-semibold text-ink not-italic">Frank Tawiah, MBA, CFA,</b> chief executive,
            at a virtual-assets summit in Accra, 2026.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
