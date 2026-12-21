import { Reveal } from "./Reveal";

type Fact = { value: string; label: string };

export function FactCard({ facts, title }: { facts: Fact[]; title?: string }) {
  return (
    <div className=" border border-line bg-paper p-6 md:p-7">
      {title && <p className="eyebrow mb-3 text-burgundy">{title}</p>}
      <dl className="divide-y divide-line">
        {facts.map((f) => (
          <div key={f.value} className="flex flex-col-reverse py-3.5 first:pt-0 last:pb-0">
            <dt className="text-sm text-muted">{f.label}</dt>
            <dd className="font-display text-[1.75rem] leading-tight font-medium tracking-tight text-teal">{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Split({ eyebrow, title, body, items }: { eyebrow: string; title: string; body: string; items: { title: string; desc: string }[] }) {
  return (
    <section className="section-y border-y border-ink bg-paper">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow mb-5 text-burgundy">{eyebrow}</p>
          <h2 className="font-display text-4xl leading-[1.02] font-medium tracking-[-0.03em] text-balance md:text-5xl">{title}</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">{body}</p>
        </Reveal>
        <ul className="grid gap-px overflow-hidden border-y border-ink bg-line sm:grid-cols-2 lg:col-span-7">
          {items.map((item, i) => (
            <Reveal as="li" key={item.title} delay={i * 60} className="bg-paper p-6 md:p-7">
              <span aria-hidden="true" className="mb-4 block font-display text-gold-deep italic">{["I","II","III","IV","V","VI"][i]}.</span>
              <h3 className="font-display text-[1.375rem] leading-tight font-medium tracking-tight">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
