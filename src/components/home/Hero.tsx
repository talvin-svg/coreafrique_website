import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

const doors = [
  {
    href: "/services/blockchain-education",
    kicker: "For teams & professionals",
    title: "Train my team",
    body: "Workshops and courses on blockchain, digital assets and Ghana's VASP rules.",
  },
  {
    href: "/services/investment-advisory",
    kicker: "For founders & investors",
    title: "Advise my business",
    body: "Capital raising, market entry, valuation and digital-asset strategy.",
  },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="container-page grid gap-12 pt-28 pb-16 md:pt-32 lg:grid-cols-12 lg:gap-12 lg:pt-36 lg:pb-24">
        {/* Copy */}
        <div className="flex flex-col lg:col-span-7 lg:pt-10">
          <p className="eyebrow rise mb-8 flex items-center gap-3 text-gold-deep">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-burgundy" />
            Investment advisory &amp; blockchain education · Accra
          </p>

          <h1 className="rise font-display text-[3.25rem] leading-[0.95] font-light tracking-[-0.04em] text-balance sm:text-7xl lg:text-[6.25rem]" style={d(80)}>
            Don&apos;t replace the rails.{" "}
            <span className="relative inline-block whitespace-nowrap text-teal">
              Connect
              <svg aria-hidden="true" viewBox="0 0 300 20" preserveAspectRatio="none" className="absolute -bottom-1 left-0 h-3 w-full text-gold md:-bottom-2 md:h-4">
                <path d="M3 14 C 60 4, 140 4, 297 11" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" className="draw" />
              </svg>
            </span>{" "}
            to them.
          </h1>

          <p className="rise mt-9 max-w-xl text-lg leading-relaxed text-pretty text-muted md:text-xl" style={d(160)}>
            Trillions already move through the systems banks run today. We help Ghana&apos;s institutions,
            businesses and professionals put blockchain to work <em>alongside</em> them, through training that
            builds real understanding and advice that gets deals done.
          </p>

          {/* Two front doors */}
          <div className="rise mt-12 grid gap-3 sm:grid-cols-2" style={d(240)}>
            {doors.map((door, i) => (
              <Link
                key={door.href}
                href={door.href}
                className={`group relative flex flex-col overflow-hidden rounded-3xl border p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 md:p-7 ${
                  i === 0
                    ? "border-teal bg-teal text-ivory hover:shadow-[0_24px_40px_-20px_rgb(13_63_69/0.6)]"
                    : "border-line-strong bg-paper hover:border-ink hover:shadow-[0_24px_40px_-24px_rgb(11_34_38/0.3)]"
                }`}
              >
                <span className={`eyebrow ${i === 0 ? "text-gold-light" : "text-gold-deep"}`}>{door.kicker}</span>
                <span className="mt-4 flex items-center justify-between gap-4 font-display text-[1.75rem] leading-none font-light tracking-tight">
                  {door.title}
                  <span
                    className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${
                      i === 0 ? "border-ivory/30 group-hover:bg-ivory group-hover:text-teal" : "border-line-strong group-hover:border-ink group-hover:bg-ink group-hover:text-ivory"
                    }`}
                  >
                    <Arrow />
                  </span>
                </span>
                <span className={`mt-3 text-sm leading-relaxed ${i === 0 ? "text-ivory/70" : "text-muted"}`}>{door.body}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Photo */}
        <figure className="rise relative lg:col-span-5" style={d(120)}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-teal-deep sm:aspect-[5/4] lg:aspect-[3/4]">
            <Image
              src="/images/home/frank-summit.jpg"
              alt="Frank Tawiah, CEO of Core Afrique, at a virtual-assets summit in Accra"
              fill
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="slow-zoom object-cover object-[30%_35%]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-teal-deep/85 via-transparent to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4 text-ivory md:right-7 md:bottom-7 md:left-7">
              <div>
                <p className="font-display text-xl leading-tight font-light md:text-2xl">Frank Tawiah, MBA, CFA</p>
                <p className="mt-1 text-sm text-ivory/70">Chief Executive Officer</p>
              </div>
              <p className="eyebrow hidden shrink-0 text-gold-light sm:block">Delegate · 2026</p>
            </div>
          </div>
          <figcaption className="mt-4 flex items-center justify-between border-t border-line pt-3 text-sm text-muted">
            <span>At a virtual-assets summit, Accra</span>
            <span className="tabular-nums">14+ yrs in markets</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
