const nodes = [
  { title: "Core banking", body: "Systems the bank already runs" },
  { title: "Standard message", body: "Sent over existing payment rails" },
  { title: "Licensed provider", body: "Inside Ghana’s VASP framework" },
  { title: "On-chain action", body: "Stablecoin transfer or tokenised fund" },
];

/** The signature band: how a bank connects to blockchain without rebuilding. */
export function Rails() {
  return (
    <section aria-labelledby="rails-title" className="mt-16 bg-teal text-ivory lg:mt-20">
      <div className="container-page grid gap-10 py-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:items-center lg:py-11">
        <div>
          <p className="eyebrow mb-2.5 text-gold-light">How a bank connects</p>
          <h2 id="rails-title" className="font-display text-[1.75rem] leading-[1.1] font-medium">
            No rebuild. One bridge.
          </h2>
        </div>
        <ol className="relative grid grid-cols-2 gap-y-8 md:grid-cols-4 md:gap-y-0">
          <span aria-hidden="true" className="absolute top-[11px] right-3 left-3 hidden h-0.5 bg-ivory/25 md:block" />
          <span aria-hidden="true" className="rail-token absolute top-[7px] left-2 hidden size-2.5 rounded-full bg-gold-light shadow-[0_0_0_6px_rgb(217_185_127/0.18)] md:block" />
          {nodes.map((n, i) => (
            <li key={n.title} className="relative pt-9 pr-4">
              <span
                aria-hidden="true"
                className={`absolute top-1 left-1 size-4 rounded-full border-2 border-gold-light ${i === nodes.length - 1 ? "bg-gold-light" : "bg-teal"}`}
              />
              <span className="sr-only">Step {i + 1}: </span>
              <b className="block font-display text-[1.1875rem] leading-tight font-medium">{n.title}</b>
              <span className="mt-1 block text-[0.8125rem] leading-snug text-ivory/65">{n.body}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
