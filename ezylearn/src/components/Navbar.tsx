import { useState } from 'react'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const navItemClass =
    'text-sm font-medium text-ink/80 hover:text-brand transition px-3 py-2'

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b border-slate-100">
      <div className="container-responsive flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-brand text-white font-bold">E</span>
          <span className="font-display text-xl font-extrabold text-ink">EZY Learn</span>
        </a>
        <nav className="hidden md:flex items-center gap-1">
          <a className={navItemClass} href="#features">AI Tools</a>
          <a className={navItemClass} href="#how">How it Works</a>
          <a className={navItemClass} href="#courses">Courses</a>
          <a className={navItemClass} href="#mentors">Mentors</a>
          <a className={navItemClass} href="#contact">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <button className="btn-secondary">Log in</button>
          <button className="btn-primary">Get Started</button>
        </div>
        <button
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-md border border-slate-200"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <i className="fa-solid fa-bars text-lg text-ink"></i>
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-slate-100 bg-white">
          <div className="container-responsive py-4 grid gap-2">
            <a className={navItemClass} href="#features" onClick={() => setOpen(false)}>AI Tools</a>
            <a className={navItemClass} href="#how" onClick={() => setOpen(false)}>How it Works</a>
            <a className={navItemClass} href="#courses" onClick={() => setOpen(false)}>Courses</a>
            <a className={navItemClass} href="#mentors" onClick={() => setOpen(false)}>Mentors</a>
            <a className={navItemClass} href="#contact" onClick={() => setOpen(false)}>Contact</a>
            <div className="pt-2 flex gap-2">
              <button className="btn-secondary w-full">Log in</button>
              <button className="btn-primary w-full">Get Started</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
