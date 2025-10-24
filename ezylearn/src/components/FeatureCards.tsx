export default function FeatureCards() {
  const features = [
    { icon: 'fa-brain', title: 'AI Based Course Selector', desc: 'Personalized learning paths' },
    { icon: 'fa-display', title: 'AI Based Scenarios', desc: 'Real-world practice labs' },
    { icon: 'fa-list-check', title: 'AI Based Quizzes/Tests', desc: 'Master with assessments' },
    { icon: 'fa-gamepad', title: 'AI Based Gamification', desc: 'Learn with fun rewards' },
  ]
  return (
    <section id="features" className="section bg-white">
      <div className="container-responsive">
        <h2 className="heading-lg">AI Powered Learning</h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <div key={f.title} className="rounded-xl bg-peach p-5 border border-orange-200">
              <i className={`fa-solid ${f.icon} text-brand text-2xl`}></i>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-1 text-sm text-muted">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
