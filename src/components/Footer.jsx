import { Link } from 'react-router-dom';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-auto bg-slate-950 text-slate-100" role="contentinfo">
      <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="rounded-4xl border border-slate-800 bg-slate-900/85 p-6 sm:p-8 shadow-[0_30px_90px_-40px_rgba(15,23,42,0.9)]">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.8fr_1fr_1fr]">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-sky-300 ring-1 ring-sky-500/20">
                UnitVerse
              </span>
              <h2 className="max-w-xl text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Smart conversions, fast results
              </h2>
              <p className="max-w-lg text-sm leading-6 text-slate-400">
                All-in-one conversion tools for units, finance, health, and quick utilities. Minimal, useful, and mobile-first.
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Explore</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <Link to="/" className="transition-colors hover:text-white hover:underline">Home</Link>
                </li>
                <li>
                  <Link to="/converter" className="transition-colors hover:text-white hover:underline">Converter</Link>
                </li>
                <li>
                  <Link to="/calculator" className="transition-colors hover:text-white hover:underline">Calculator</Link>
                </li>
                <li>
                  <Link to="/reference" className="transition-colors hover:text-white hover:underline">Reference</Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.16em] text-slate-400">Support</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-300">
                <li>
                  <Link to="/contact" className="transition-colors hover:text-white hover:underline">Contact</Link>
                </li>
                <li>
                  <Link to="/dev" className="transition-colors hover:text-white hover:underline">Developer</Link>
                </li>
                <li>
                  <Link to="/history" className="transition-colors hover:text-white hover:underline">History</Link>
                </li>
                <li>
                  <Link to="/privacy" className="transition-colors hover:text-white hover:underline">Privacy</Link>
                </li>
                <li>
                  <Link to="/terms" className="transition-colors hover:text-white hover:underline">Terms</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-8 border-t border-slate-800 pt-6 text-sm text-slate-500 sm:flex sm:items-center sm:justify-between">
            <p className="text-slate-400">© {currentYear} UnitVerse. All rights reserved.</p>
            <div className="mt-4 flex flex-wrap gap-3 text-slate-300 sm:mt-0">
              <Link to="/favorites" className="transition-colors hover:text-white hover:underline">Favorites</Link>
              <Link to="/bmi" className="transition-colors hover:text-white hover:underline">BMI</Link>
              <Link to="/mortgage" className="transition-colors hover:text-white hover:underline">Mortgage</Link>
              <Link to="/qrcode" className="transition-colors hover:text-white hover:underline">QR Code</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
