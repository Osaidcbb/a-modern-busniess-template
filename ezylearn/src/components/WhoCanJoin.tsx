export default function WhoCanJoin() {
  const items = [
    { num: '01', title: 'Job Seekers' },
    { num: '02', title: 'Individuals & Students' },
    { num: '03', title: 'Working Professionals' },
    { num: '04', title: 'Enterprises' },
  ]
  return (
    <section className="section bg-white">
      <div className="container-responsive">
        <h2 className="heading-lg">Skill Development Schemes For All</h2>
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {items.map((it) => (
            <div key={it.num} className="rounded-lg border border-slate-200 p-5">
              <div className="text-accent font-display text-2xl font-extrabold">{it.num}</div>
              <div className="mt-2 font-semibold text-ink">{it.title}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
