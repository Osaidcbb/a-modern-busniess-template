export default function Footer() {
  return (
    <footer id="contact" className="bg-brand text-white">
      <div className="container-responsive py-12 grid gap-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-white text-brand font-bold">E</span>
            <span className="font-display text-xl font-extrabold">EZY Learn</span>
          </div>
          <p className="mt-4 text-sm text-white/80">
            Upskill with AI-powered learning paths. Subscribe to our newsletter.
          </p>
          <form className="mt-4 flex gap-2">
            <input type="email" placeholder="Email address" className="flex-1 rounded-md px-3 py-2 text-ink" />
            <button className="btn-primary">Subscribe</button>
          </form>
        </div>
        <div>
          <div className="font-semibold">Quick Links</div>
          <ul className="mt-3 space-y-2 text-white/80 text-sm">
            <li><a href="#features" className="hover:underline">AI Tools</a></li>
            <li><a href="#courses" className="hover:underline">Courses</a></li>
            <li><a href="#mentors" className="hover:underline">Mentors</a></li>
          </ul>
        </div>
        <div>
          <div className="font-semibold">Contact Us</div>
          <ul className="mt-3 space-y-2 text-white/80 text-sm">
            <li><i className="fa-solid fa-location-dot mr-2"></i> Hyderabad, India</li>
            <li><i className="fa-solid fa-envelope mr-2"></i> contact@ezy.learn</li>
            <li><i className="fa-solid fa-phone mr-2"></i> +91 90000 00000</li>
          </ul>
          <div className="mt-4 flex gap-3 text-lg">
            <a href="#" aria-label="Twitter" className="hover:text-accent"><i className="fa-brands fa-x-twitter"></i></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-accent"><i className="fa-brands fa-linkedin"></i></a>
            <a href="#" aria-label="Facebook" className="hover:text-accent"><i className="fa-brands fa-facebook"></i></a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-white/70 text-sm">© {new Date().getFullYear()} EZY Learn. All rights reserved.</div>
    </footer>
  )
}
