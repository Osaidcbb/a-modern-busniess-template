export default function Certifications() {
  const certs = [
    { label: 'ISO 27001' },
    { label: 'ISO 9001' },
    { label: 'ISO 20000' },
    { label: 'ISO 29993' },
  ]
  const partners = ['NASSCOM Foundation', 'Skill India', 'Startup India', 'T-Hub Hyderabad']

  return (
    <section className="section bg-white">
      <div className="container-responsive">
        <h2 className="heading-lg">Our Certifications</h2>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {certs.map((c) => (
            <div key={c.label} className="rounded-lg border border-slate-200 p-5 text-center">
              <i className="fa-solid fa-certificate text-accent text-2xl"></i>
              <div className="mt-2 text-sm font-semibold text-ink">{c.label}</div>
            </div>
          ))}
        </div>

        <h3 className="mt-12 heading-lg">Our Collaborations</h3>
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {partners.map((p) => (
            <div key={p} className="rounded-lg border border-slate-200 p-5 text-center">
              <i className="fa-solid fa-handshake text-brand text-2xl"></i>
              <div className="mt-2 text-sm font-semibold text-ink">{p}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
