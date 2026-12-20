import { Reveal } from "./Reveal";

type Item = { title: string; description: string };

/** Editorial numbered rows: number, title, description. */
export function NumberedList({ items }: { items: Item[] }) {
  return (
    <ol className="border-b border-line">
      {items.map((item, i) => (
        <Reveal
          as="li"
          key={item.title}
          delay={i * 60}
          className="group grid gap-x-8 gap-y-3 border-t border-line py-8 md:grid-cols-[5rem_minmax(0,5fr)_minmax(0,6fr)] md:py-10"
        >
          <span className="font-display text-lg font-light text-gold-deep tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="font-display text-2xl leading-tight font-light tracking-tight text-balance transition-colors group-hover:text-teal md:text-[1.75rem]">
            {item.title}
          </h3>
          <p className="leading-relaxed text-muted md:pt-1">{item.description}</p>
        </Reveal>
      ))}
    </ol>
  );
}
