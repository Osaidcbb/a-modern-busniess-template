export default function Hero() {
  return (
    <section className="section bg-white" id="hero">
      <div className="container-responsive grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <span className="badge">World's First AI Based Online Learning Platform</span>
          <h1 className="heading-xl mt-4">Skill Your Way Up To Success With Us</h1>
          <p className="mt-4 max-w-xl text-muted">
            Courses, real-time labs, quizzes and scenarios needed for the future of work.
          </p>
          <div className="mt-6 flex gap-3">
            <a className="btn-primary" href="#courses">Explore Courses</a>
            <a className="btn-secondary" href="#features">AI Features</a>
          </div>

          <div className="mt-8 bg-peach/60 rounded-lg p-3 sm:p-4">
            <div className="flex items-center gap-2">
              <i className="fa-solid fa-magnifying-glass text-brand"></i>
              <input
                className="flex-1 bg-transparent outline-none placeholder:text-muted text-sm"
                placeholder="Search for courses, skills, exams..."
              />
              <button className="btn-primary">Search</button>
            </div>
          </div>
        </div>
        <div className="relative lg:justify-self-end">
          <div className="absolute -top-6 -right-6 h-48 w-48 rounded-full bg-accent/20 blur-2xl"></div>
          <img
            src="https://images.unsplash.com/photo-1550525811-e5869dd03032?q=80&w=1200&auto=format&fit=crop"
            alt="Student"
            className="relative z-10 w-full max-w-md mx-auto rounded-xl shadow-xl"
          />
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { icon: 'fa-brain', label: 'AI Course Selector' },
              { icon: 'fa-display', label: 'AI Scenarios' },
              { icon: 'fa-list-check', label: 'AI Quizzes' },
              { icon: 'fa-gamepad', label: 'Gamification' },
            ].map((f) => (
              <div key={f.label} className="bg-peach rounded-lg p-3 text-center">
                <i className={`fa-solid ${f.icon} text-brand text-xl`}></i>
                <div className="mt-2 text-xs font-medium text-ink">{f.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
