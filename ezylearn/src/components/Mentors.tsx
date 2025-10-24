type Mentor = { name: string; role: string; rating: number; exp: string }

const mentors: Mentor[] = [
  { name: 'Sandeep', role: 'Software Architect', rating: 4.8, exp: '12+ yrs' },
  { name: 'Sudhanshu', role: 'Full Stack Trainer', rating: 4.9, exp: '10+ yrs' },
  { name: 'Ruchika Tuteja', role: 'Data Analyst Mentor', rating: 4.7, exp: '8+ yrs' },
]

export default function Mentors() {
  return (
    <section id="mentors" className="section bg-white">
      <div className="container-responsive">
        <h2 className="heading-lg">Meet Our Professional Mentors & Trainers</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {mentors.map((m) => (
            <article key={m.name} className="rounded-xl border border-slate-200 p-5">
              <div className="flex items-center gap-4">
                <img
                  src="https://i.pravatar.cc/100"
                  alt={m.name}
                  className="h-14 w-14 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-ink">{m.name}</div>
                  <div className="text-xs text-muted">{m.role}</div>
                  <div className="mt-1 text-xs text-accent">
                    <i className="fa-solid fa-star"></i> {m.rating} • {m.exp}
                  </div>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">
                Trains on industry-ready skills with real-time projects and placement support.
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
