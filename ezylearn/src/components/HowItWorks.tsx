export default function HowItWorks() {
  const steps = [
    'Join Today',
    'Pick a Skill',
    'AI Plans Path',
    'Practice Labs',
    'Quizzes & Tests',
    'Get Certified',
  ]
  return (
    <section id="how" className="section bg-brand text-white">
      <div className="container-responsive">
        <h2 className="font-display text-2xl sm:text-3xl font-bold">How It Works</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {steps.map((s, idx) => (
            <div key={s} className="rounded-xl bg-white/10 p-5 text-center">
              <div className="text-peach text-3xl font-extrabold">{String(idx + 1).padStart(2, '0')}</div>
              <div className="mt-2 text-sm font-medium">{s}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
