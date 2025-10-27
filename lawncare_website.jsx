import React from "react";

export default function LawncareLanding() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-green-50 text-slate-800 flex flex-col">
      {/* Header / Nav */}
      <header className="w-full bg-white/80 backdrop-blur sticky top-0 border-b border-blue-200/60 z-20 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between p-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-green-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-900/20">
              KD
            </div>
            <div className="leading-tight">
              <p className="text-xl font-semibold text-slate-900">Kd's Lawn and Landscape</p>
              <p className="text-[12px] font-medium text-slate-500 flex flex-wrap gap-1">
                <span className="text-blue-600">Paver Patios</span>
                <span className="text-slate-400">•</span>
                <span className="text-green-600">Maintenance</span>
                <span className="text-slate-400">•</span>
                <span>Clean Ups</span>
              </p>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
            <a href="#services" className="hover:text-blue-700">Services</a>
            <a href="#work" className="hover:text-blue-700">Our Work</a>
            <a href="#about" className="hover:text-blue-700">Why Us</a>
            <a
              href="#contact"
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:brightness-110 transition font-semibold"
            >
              Get a Quote
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none [background-image:radial-gradient(circle_at_20%_20%,rgba(37,99,235,0.12)_0%,transparent_70%)]" />
        <div className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/70 backdrop-blur px-3 py-1 text-[11px] font-semibold text-blue-700 shadow-sm shadow-blue-900/5 w-fit">
              <span className="w-2 h-2 rounded-full bg-gradient-to-br from-blue-600 to-green-500 animate-pulse"></span>
              <span>Locally owned • Insured</span>
            </div>

            <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 leading-tight">
              Clean, sharp yards.<br className="hidden md:block" />
              Custom paver patios.
            </h1>
            <p className="text-lg text-slate-600 max-w-lg">
              Full-service lawn, shrub, and tree maintenance — plus professional paver patios,
              sidewalks, and driveways. We make your property look put together and stay that way.
            </p>
            <ul className="text-slate-700 text-sm grid gap-2">
              <li className="flex items-start gap-2"><span className="text-blue-600 font-bold">•</span> Weekly / bi‑weekly lawn service</li>
              <li className="flex items-start gap-2"><span className="text-blue-600 font-bold">•</span> Paver patios, walkways, and driveways</li>
              <li className="flex items-start gap-2"><span className="text-green-600 font-bold">•</span> Hedge, shrub & tree shaping</li>
              <li className="flex items-start gap-2"><span className="text-green-600 font-bold">•</span> Seasonal cleanups & hauling</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#contact"
                className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white text-center font-semibold shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:brightness-110 transition"
              >
                Request a Free Quote
              </a>
              <a
                href="#work"
                className="px-5 py-3 rounded-xl border border-slate-300 bg-white text-center font-semibold text-slate-800 hover:border-slate-400 hover:bg-slate-50 transition"
              >
                See Recent Jobs
              </a>
            </div>
            <p className="text-xs text-slate-500">Local • Reliable • No nonsense pricing</p>
          </div>

          {/* Hero image showcase card */}
          <div className="relative">
            <div className="rounded-2xl bg-white shadow-xl shadow-blue-900/10 border border-blue-100 overflow-hidden">
              <div className="aspect-[4/3] bg-gradient-to-br from-blue-700 via-blue-600 to-green-500 flex items-center justify-center text-white text-center p-8">
                <div className="space-y-2">
                  <p className="text-xl font-semibold">Before / After</p>
                  <p className="text-sm max-w-[16rem] mx-auto text-white/90">
                    We'll drop real project photos here: clean edges, fresh stripes, and custom paver installs.
                  </p>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl border border-slate-200 shadow-xl shadow-slate-900/5 p-4 w-44 text-xs">
              <p className="font-semibold text-slate-900">Driveway Pavers</p>
              <p className="text-slate-600">Built to handle daily parking and weather without sinking or cracking.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-white border-y border-slate-200 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 text-center mb-2">What we do</h2>
          <p className="text-slate-600 text-center max-w-2xl mx-auto mb-12 text-sm md:text-base">
            One-time clean up or full maintenance program — plus custom hardscape installs that boost curb appeal fast.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Pavers Card */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-10px_rgba(0,0,0,0.12)] p-6 flex flex-col relative overflow-hidden">
              <div className="absolute right-4 top-4 text-[10px] font-semibold text-white bg-gradient-to-r from-blue-600 to-green-500 px-2 py-1 rounded-md shadow-md shadow-blue-900/20">
                Hardscape
              </div>
              <div className="text-sm font-semibold text-blue-700 bg-blue-100/40 border border-blue-200 inline-block px-3 py-1 rounded-full w-fit mb-4">Paver Work</div>
              <h3 className="text-lg font-semibold text-slate-900">Patios, Walkways & Driveways</h3>
              <p className="text-slate-600 text-sm mt-2 flex-1">
                Custom paver installs that add value and boost curb appeal. Solid base prep so it stays level and drains right.
              </p>
              <ul className="text-slate-700 text-sm mt-4 grid gap-1">
                <li>• Backyard patios & fire pit areas</li>
                <li>• Side yard / trash can paths</li>
                <li>• Full driveway installs</li>
                <li>• Lift & reset sinking pavers</li>
              </ul>
            </div>

            {/* Maintenance Card */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-10px_rgba(0,0,0,0.12)] p-6 flex flex-col relative overflow-hidden">
              <div className="absolute right-4 top-4 text-[10px] font-semibold text-white bg-gradient-to-r from-blue-600 to-green-500 px-2 py-1 rounded-md shadow-md shadow-blue-900/20">
                Weekly / Bi-weekly
              </div>
              <div className="text-sm font-semibold text-green-700 bg-green-100/60 border border-green-200 inline-block px-3 py-1 rounded-full w-fit mb-4">Maintenance</div>
              <h3 className="text-lg font-semibold text-slate-900">Lawn / Shrub / Tree Care</h3>
              <p className="text-slate-600 text-sm mt-2 flex-1">
                Mowing, edging, blowing, plus trimming and shaping so everything looks tight and intentional.
              </p>
              <ul className="text-slate-700 text-sm mt-4 grid gap-1">
                <li>• Weekly or bi‑weekly mowing</li>
                <li>• String trimming & edging</li>
                <li>• Hedge and shrub shaping</li>
                <li>• Small tree pruning & haul away</li>
              </ul>
            </div>

            {/* Cleanup Card */}
            <div className="rounded-2xl border border-slate-200 bg-white shadow-[0_20px_60px_-10px_rgba(0,0,0,0.12)] p-6 flex flex-col relative overflow-hidden">
              <div className="absolute right-4 top-4 text-[10px] font-semibold text-white bg-gradient-to-r from-blue-600 to-green-500 px-2 py-1 rounded-md shadow-md shadow-blue-900/20">
                Fast Turnaround
              </div>
              <div className="text-sm font-semibold text-green-700 bg-green-100/60 border border-green-200 inline-block px-3 py-1 rounded-full w-fit mb-4">Clean Ups</div>
              <h3 className="text-lg font-semibold text-slate-900">Seasonal / One‑Time / Rental Flip</h3>
              <p className="text-slate-600 text-sm mt-2 flex-1">
                Overgrown yard? HOA notice? Moving out? We come in hard and haul everything off same day.
              </p>
              <ul className="text-slate-700 text-sm mt-4 grid gap-1">
                <li>• Leaf / branch removal</li>
                <li>• Weed control & bed cleanup</li>
                <li>• Storm debris haul-off</li>
                <li>• Rental / real estate make-ready</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section id="about" className="py-16 md:py-20 bg-gradient-to-br from-white to-green-50/60">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Why people call us back</h2>
            <ul className="space-y-4 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-200 shadow flex items-center justify-center font-bold text-blue-700">1</div>
                <div>
                  <p className="font-semibold text-slate-900">We actually show up</p>
                  <p className="text-slate-600">Reliable schedules for mowing and maintenance. No guessing, no chasing.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-green-200 shadow flex items-center justify-center font-bold text-green-700">2</div>
                <div>
                  <p className="font-semibold text-slate-900">Straight pricing</p>
                  <p className="text-slate-600">No surprise add-ons. You know the cost before we start.</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl bg-white border border-blue-200 shadow flex items-center justify-center font-bold text-blue-700">3</div>
                <div>
                  <p className="font-semibold text-slate-900">Clean finish work</p>
                  <p className="text-slate-600">Crisp edges, clean blow-off, and we haul away our mess when we leave.</p>
                </div>
              </li>
            </ul>

            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5">
              <p className="text-sm text-slate-700 italic">“Yard was rough. We had weeds, branches everywhere, and the front looked dead. They knocked it out in one afternoon and it legit looked like new construction again.”</p>
              <p className="text-xs font-semibold text-slate-900 pt-3">— Homeowner, happy with cleanup</p>
            </div>
          </div>

          {/* Badges */}
          <div className="grid sm:grid-cols-2 gap-4 text-center">
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col items-center justify-center">
              <p className="text-3xl font-extrabold bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent leading-none">100%</p>
              <p className="text-sm font-semibold text-slate-900 mt-2">Locally owned</p>
              <p className="text-xs text-slate-600 mt-1">Real people, not a call center</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col items-center justify-center">
              <p className="text-3xl font-extrabold bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent leading-none">Fast</p>
              <p className="text-sm font-semibold text-slate-900 mt-2">Most quotes same day</p>
              <p className="text-xs text-slate-600 mt-1">Text us a couple pics</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col items-center justify-center">
              <p className="text-3xl font-extrabold bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent leading-none">Full service</p>
              <p className="text-sm font-semibold text-slate-900 mt-2">Softscape + Hardscape</p>
              <p className="text-xs text-slate-600 mt-1">Grass to pavers</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white shadow-sm p-6 flex flex-col items-center justify-center">
              <p className="text-3xl font-extrabold bg-gradient-to-br from-blue-600 to-green-500 bg-clip-text text-transparent leading-none">No hassle</p>
              <p className="text-sm font-semibold text-slate-900 mt-2">We haul the debris</p>
              <p className="text-xs text-slate-600 mt-1">Property ready same day</p>
            </div>
          </div>
        </div>
      </section>

      {/* Work / Gallery */}
      <section id="work" className="py-16 md:py-20 bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Recent Projects</h2>
              <p className="text-slate-600 text-sm max-w-md">The kind of work we do every day — paver installs, edging, cleanups, and regular lawn care.</p>
            </div>
            <a href="#contact" className="text-sm font-semibold text-blue-700 hover:text-blue-800">Book your project →</a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Paver Patio Install
            </div>
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Driveway Upgrade
            </div>
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Weekly Lawn Service
            </div>
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Shrub Shaping / Hedge Line
            </div>
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Tree Trim + Haul Off
            </div>
            <div className="bg-slate-100 rounded-2xl aspect-[4/3] flex items-center justify-center text-slate-500 text-sm border border-slate-200 shadow-inner">
              Full Cleanup / HOA Save
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-16 md:py-20 bg-gradient-to-t from-blue-600 to-green-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_20%_20%,white_0%,transparent_60%)]" />
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-extrabold leading-tight">Get a free quote</h2>
            <p className="text-white/90 text-sm max-w-md">
              Fastest way: text us pictures of the yard / area that needs work. For paver installs, include a rough size (like 12x20 patio, 2-car driveway, etc.).
            </p>
            <div className="bg-white/10 backdrop-blur rounded-2xl border border-white/20 shadow-xl shadow-slate-900/40 p-5 w-fit text-sm">
              <p className="font-semibold text-white">Call / Text:</p>
              <p className="text-white text-lg font-bold tracking-wide">575‑517‑5386</p>
              <p className="text-white/80 text-xs pt-2">Mon–Sat • 8am–6pm</p>
              <p className="text-white text-xs pt-2">Email: kdow.lawn@gmail.com</p>
            </div>
            <p className="text-[10px] text-white/70 max-w-xs">We respect your time. No spam, no junk marketing.</p>
          </div>

          <form className="bg-white rounded-2xl shadow-xl shadow-slate-900/20 p-6 text-slate-800 border border-blue-200/40">
            <div className="grid gap-4">
              <div className="grid gap-2">
                <label className="text-sm font-semibold text-slate-700">Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-semibold text-slate-700">Phone</label>
                <input
                  type="tel"
                  placeholder="575-517-5386"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm font-semibold text-slate-700">What do you need?</label>
                <textarea
                  placeholder="Example: bi-weekly mowing and shrub cleanup in front yard"
                  className="min-h-[90px] w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-green-500 text-white font-semibold text-sm py-3 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/40 hover:brightness-110 transition"
              >
                Get My Quote
              </button>
              <p className="text-[10px] text-slate-500 text-center">You're just asking for a quote. No commitment.</p>
            </div>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 text-xs py-12">
        <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-2 col-span-2 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-green-500 text-white flex items-center justify-center font-bold text-base shadow-md shadow-blue-900/30">
                KD
              </div>
              <p className="text-sm font-semibold text-white leading-tight">Kd's Lawn and Landscape</p>
            </div>
            <p className="text-slate-500 text-[11px] max-w-[16rem]">Local lawn care, shrub and tree shaping, seasonal cleanups, and custom paver installs.</p>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-2">Services</p>
            <ul className="space-y-1">
              <li>Lawn mowing & edging</li>
              <li>Shrub / hedge trimming</li>
              <li>Tree pruning & haul-off</li>
              <li>Paver patios & walkways</li>
              <li>Paver driveways</li>
              <li>Full yard cleanups</li>
            </ul>
          </div>

          <div>
            <p className="text-white font-semibold text-sm mb-2">Contact</p>
            <ul className="space-y-1">
              <li>Call / Text: 575‑517‑5386</li>
              <li>Email: kdow.lawn@gmail.com</li>
              <li>Mon–Sat • 8am–6pm</li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 pt-8 text-[10px] text-slate-600 text-center border-t border-slate-800">
          <p>© {new Date().getFullYear()} Kd's Lawn and Landscape. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
