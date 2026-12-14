import { statCards, timeline } from "@/data/portfolio";

export default function StatsSection() {
  return (
    <section id="stats" className="mx-auto max-w-6xl px-4 py-16">
      <p className="font-mono text-xs font-bold uppercase text-ink/60">
        {"// riwayat"}
      </p>
      <h2 className="mt-1 font-display text-3xl font-bold uppercase italic tracking-tight sm:text-4xl">
        Riwayat & Statistik
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Timeline perjalanan */}
        <div className="rounded-2xl border-2 border-ink bg-white p-6 shadow-hard">
          <h3 className="font-display text-xl font-bold uppercase tracking-tight">
            Perjalanan Karier
          </h3>
          <ol className="mt-5 space-y-5 border-l-2 border-dashed border-ink/30 pl-6">
            {timeline.map((item) => (
              <li key={item.year} className="relative">
                <span className="absolute -left-[31px] top-1 h-3.5 w-3.5 rounded-full border-2 border-ink bg-sun" />
                <p className="font-mono text-xs font-bold text-ink/60">
                  {item.year}
                </p>
                <p className="font-display text-base font-bold uppercase tracking-tight">
                  {item.title}
                </p>
                <p className="mt-1 text-sm font-medium text-ink/70">
                  {item.desc}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Kartu statistik */}
        <div className="grid grid-cols-2 gap-4">
          {statCards.map((card) => (
            <div
              key={card.label}
              className={`press flex flex-col justify-center rounded-2xl border-2 border-ink p-6 shadow-hard hover:shadow-hard-lg ${card.color}`}
            >
              <p className="font-mono text-4xl font-bold">{card.value}</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-wide text-ink/70">
                {card.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
