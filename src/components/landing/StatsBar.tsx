export function StatsBar({ stats }: { stats: string[] }) {
  return (
    <section className="border-y border-white/6 bg-black/10">
      <div className="section-shell overflow-x-auto">
        <div className="flex min-w-max items-center py-5">
          {stats.map((stat, index) => (
            <div key={stat} className="flex items-center">
              <p className="px-6 text-sm uppercase tracking-[0.26em] text-[var(--color-text)]">{stat}</p>
              {index < stats.length - 1 ? (
                <span className="h-6 w-px bg-[linear-gradient(180deg,transparent,rgba(201,168,76,0.65),transparent)]" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
