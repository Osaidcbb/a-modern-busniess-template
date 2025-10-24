export default function Achievements() {
  const stats = [
    { value: '100+', label: 'Students Trained' },
    { value: '50+', label: 'Courses' },
    { value: '70%', label: 'Placement Success' },
  ]
  return (
    <section className="section bg-peach/50">
      <div className="container-responsive grid items-center gap-8 lg:grid-cols-[1fr,1fr]">
        <img
          alt="Achievements"
          src="https://images.unsplash.com/photo-1543269664-76bc3997d9ea?q=80&w=1200&auto=format&fit=crop"
          className="w-full rounded-xl shadow-lg"
        />
        <div>
          <h2 className="heading-lg">Our Achievements</h2>
          <div className="mt-6 grid grid-cols-3 gap-4">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg bg-white p-5 text-center shadow-sm">
                <div className="font-display text-2xl font-extrabold text-brand">{s.value}</div>
                <div className="mt-1 text-xs text-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
