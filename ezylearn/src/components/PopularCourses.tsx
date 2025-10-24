type Course = { icon: string; title: string; tag: string }

const courses: Course[] = [
  { icon: 'fa-angular', title: 'Angular JS', tag: 'Beginner to Pro' },
  { icon: 'fa-aws', title: 'AWS', tag: 'Cloud Architect' },
  { icon: 'fa-vuejs', title: 'Vue JS', tag: 'Frontend Mastery' },
  { icon: 'fa-chart-column', title: 'Power BI', tag: 'Data Visualization' },
  { icon: 'fa-python', title: 'Python', tag: 'Programming' },
  { icon: 'fa-react', title: 'React JS', tag: 'Frontend' },
  { icon: 'fa-vial', title: 'Software Testing', tag: 'QA Automation' },
  { icon: 'fa-c', title: 'Core UI', tag: 'Components' },
]

export default function PopularCourses() {
  return (
    <section id="courses" className="section bg-white">
      <div className="container-responsive">
        <div className="flex items-end justify-between gap-4">
          <h2 className="heading-lg">Popular Courses</h2>
          <a href="#" className="text-brand font-semibold">View All Courses</a>
        </div>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {courses.map((c) => (
            <div key={c.title} className="rounded-xl border border-slate-200 p-5">
              <i className={`fa-brands ${c.icon} text-brand text-3xl`}></i>
              <div className="mt-4 font-display text-lg font-semibold text-ink">{c.title}</div>
              <div className="mt-1 text-xs text-muted">{c.tag}</div>
              <div className="mt-4 flex items-center gap-2">
                <span className="badge">Beginner Friendly</span>
                <span className="badge">Certificate</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
