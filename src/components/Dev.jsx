import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Dev() {
  const navigate = useNavigate();
  const { toolsTarget, professionalsTarget } = useMemo(
    () => ({
      toolsTarget: 42,
      professionalsTarget: 500,
    }),
    []
  );
  const [displayTools, setDisplayTools] = useState(1);
  const [displayProfessionals, setDisplayProfessionals] = useState(1);

  useEffect(() => {
    const duration = 1200;
    const startTime = performance.now();

    const animate = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      setDisplayTools(Math.max(1, Math.floor(progress * toolsTarget)));
      setDisplayProfessionals(Math.max(1, Math.floor(progress * professionalsTarget)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayTools(toolsTarget);
        setDisplayProfessionals(professionalsTarget);
      }
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, [toolsTarget, professionalsTarget]);

  const openContact = () => navigate('/contact');
  const shareApp = () => {
    const shareUrl = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank');
  };

  const openBuyMeACoffee = () => {
    window.open('https://www.buymeacoffee.com/AhmedAliCoder-boss', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-8 text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <span className="inline-flex rounded-full bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-sky-300">
              Developer Support Hub
            </span>
            <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Support Ahmed, the creator of UnitVerse
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              This page is your dedicated developer app for UnitVerse donation support and creator information. Help Ahmed keep the project growing with new tools, better performance, and an improved mobile experience.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="https://www.paypal.com/donate"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-blue-500 transition"
              >
                Donate with PayPal
              </a>
              <button
                type="button"
                onClick={openContact}
                className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-blue-400 hover:text-white transition"
              >
                Request donation details
              </button>
              <button
                type="button"
                onClick={shareApp}
                className="inline-flex items-center justify-center rounded-2xl bg-slate-800 px-6 py-3 text-sm font-semibold text-slate-100 hover:bg-slate-700 transition"
              >
                Share UnitVerse
              </button>
            </div>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl bg-slate-900/90 p-6 text-center border border-slate-800">
                <p className="text-4xl font-bold text-white">{displayTools}+</p>
                <p className="mt-2 text-sm text-slate-400 uppercase tracking-[0.22em]">tools & calculators</p>
              </div>
              <div className="rounded-3xl bg-slate-900/90 p-6 text-center border border-slate-800">
                <p className="text-4xl font-bold text-white">{displayProfessionals.toLocaleString()}+</p>
                <p className="mt-2 text-sm text-slate-400 uppercase tracking-[0.22em]">professional users served</p>
              </div>
            </div>
          </div>

          <div className="rounded-4xl overflow-hidden border border-slate-800 bg-slate-900/80 shadow-xl shadow-slate-950/40">
            <img
              src="/images/hero.jpg"
              alt="Hero image for UnitVerse developer page"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-12 grid gap-6 xl:grid-cols-[1fr_0.9fr]">
          <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-400">Meet the creator</p>
              <h2 className="mt-4 text-3xl font-bold text-white">The story behind UnitVerse</h2>
            </div>
            <div className="space-y-4 text-slate-300">
              <p>
                UnitVerse was built to make everyday conversions, calculations, and productivity tools easy for all users. The project is maintained by a dedicated developer who values simplicity, speed, and accessibility.
              </p>
              <p>
                The app combines modern web technologies with mobile-first design to deliver a trustworthy toolkit for students, professionals, and anyone who needs fast results.
              </p>
            </div>
          </section>

          <section className="grid gap-4">
            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <h3 className="text-xl font-semibold text-white">Why support this project</h3>
              <ul className="mt-5 space-y-4 text-slate-300">
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span>Keep UnitVerse updated with new calculators and improvements.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span>Support bug fixes, accessibility, and faster mobile performance.</span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 inline-flex h-2.5 w-2.5 rounded-full bg-sky-400" />
                  <span>Enable the developer to invest more time into feature requests.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
              <h3 className="text-xl font-semibold text-white">Developer skills</h3>
              <div className="mt-5 grid gap-3 text-slate-300 sm:grid-cols-2">
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">React</span>
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">Vite</span>
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">Tailwind CSS</span>
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">Redux Toolkit</span>
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">PWA</span>
                <span className="rounded-2xl bg-slate-950/70 px-4 py-2 text-sm">UX Design</span>
              </div>
            </div>
          </section>
        </div>

        <div className="mt-10 rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
          <div className="flex flex-col items-center gap-4 text-center">
            <img
              src="/images/Buy%20Me%20A%20Coffee%20Logo.jpg"
              alt="Buy Me A Coffee Logo"
              className="mx-auto h-24 w-auto"
            />
            <p className="max-w-2xl text-slate-300">
              Support the project by tipping the developer on Buy Me A Coffee. Your contribution helps fund new tools, maintenance, and feature improvements.
            </p>
            <button
              type="button"
              onClick={openBuyMeACoffee}
              className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-6 py-3 text-sm font-semibold text-slate-950 hover:bg-orange-400 transition"
            >
              Tip on Buy Me A Coffee
            </button>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-sky-400">Support tier</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">One-time gift</h3>
            <p className="mt-3 text-slate-300">A quick donation helps fund a new tool, bug fix, or performance upgrade.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-sky-400">Support goals</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Ongoing improvements</h3>
            <p className="mt-3 text-slate-300">Monthly support unlocks faster updates, new calculator categories, and expanded PWA features.</p>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-sky-400">Community</p>
            <h3 className="mt-4 text-2xl font-semibold text-white">Share and grow</h3>
            <p className="mt-3 text-slate-300">Help UnitVerse reach more people by sharing it with friends or on social media.</p>
          </div>
        </div>

        <div className="mt-12 rounded-3xl border border-slate-800 bg-slate-900/80 p-8">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_0.8fr] items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-400">Connect with the creator</p>
              <h2 className="mt-4 text-3xl font-bold text-white">Let's build something better together</h2>
              <p className="mt-4 text-slate-300">
                Your contribution directly supports development, UX polish, and new calculators. If you have an idea or need a feature, the contact page is the best way to reach the creator.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={openContact}
                  className="inline-flex items-center justify-center rounded-2xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-500 transition"
                >
                  Contact the developer
                </button>
                <button
                  type="button"
                  onClick={shareApp}
                  className="inline-flex items-center justify-center rounded-2xl border border-slate-700 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-100 hover:border-blue-400 hover:text-white transition"
                >
                  Share UnitVerse
                </button>
              </div>
            </div>
            <div className="rounded-3xl bg-slate-950/70 p-6 text-slate-300">
              <p className="text-sm uppercase tracking-[0.22em] text-slate-400">Fast facts</p>
              <div className="mt-6 space-y-4 text-base leading-8">
                <p><span className="font-semibold text-white">Owner:</span> Ahmed Ali</p>
                <p>
                  <span className="font-semibold text-white">GitHub:</span>{' '}
                  <a href="https://github.com/AhmedAliCoder-boss" target="_blank" rel="noreferrer" className="text-sky-300 hover:text-sky-200">
                    AhmedAliCoder-boss
                  </a>
                </p>
                <p><span className="font-semibold text-white">HBL account:</span> available via contact for secure donation transfer</p>
                <p><span className="font-semibold text-white">Platform:</span> React, Vite, Tailwind, Redux, PWA</p>
                <p><span className="font-semibold text-white">Why support:</span> faster updates, new tools, reliability</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dev;
