import Image from "next/image";

const benefits = [
  "Personalized to your profile — based on your CV, not generic averages.",
  "Europe-focused benchmarks — relevant salary context for EU markets.",
  "Actionable output — use your result in salary reviews and interviews.",
  "Fast process — upload CV and get your estimate in ~3 minutes.",
];

const faq = [
  {
    q: "How long does it take?",
    a: "Usually 2–3 minutes after uploading your CV.",
  },
  {
    q: "Is it free?",
    a: "Yes. The baseline estimate in this microtest is free.",
  },
  {
    q: "Do I need a perfect CV?",
    a: "No. An up-to-date CV with your experience and stack is enough.",
  },
  {
    q: "Which countries does it cover?",
    a: "Primary focus: European countries.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f6f7] text-slate-900">
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="rounded-3xl border border-black/5 bg-white px-6 py-6 shadow-sm sm:px-10 sm:py-8">
          <header className="flex items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Image src="/images/paymirror-logo.svg" alt="PayMirror" width={168} height={40} priority />
            </div>
            <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <a href="#how">How it works</a>
              <a href="#benefits">Benefits</a>
              <a href="#faq">FAQ</a>
            </nav>
          </header>

          <div className="mx-auto mt-8 max-w-4xl text-center sm:mt-12">
            <p className="mx-auto inline-flex items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs text-emerald-700">
              Personalized salary benchmark for European professionals
            </p>
            <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
              Find out what your
              <span className="block font-serif italic">experience is really worth</span>
              in Europe.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg">
              Upload your CV and get a personalized salary range estimate based on your role,
              seniority, and market context.
            </p>
            <div className="mt-8 flex items-center justify-center gap-3">
              <button className="rounded-full bg-slate-950 px-6 py-3 text-sm font-medium text-white shadow hover:bg-slate-800">
                Get my estimate
              </button>
            </div>
            <p className="mt-3 text-xs text-slate-500">No commitment. Result in ~3 minutes.</p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-[1.6fr_1fr]">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-[#dfe8f0] p-5">
              <Image
                src="/images/dashboard-bg.jpg"
                alt="Team discussing compensation insights"
                width={1200}
                height={820}
                className="h-72 w-full rounded-xl object-cover"
              />
              <div className="absolute left-10 top-10 w-[70%] rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur">
                <p className="text-sm font-semibold">Top Recommendation</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-700">
                  <li className="rounded-lg border border-slate-200 p-2">Senior Software Engineer — €96k–€128k</li>
                  <li className="rounded-lg border border-slate-200 p-2">Staff Backend Engineer — €108k–€146k</li>
                  <li className="rounded-lg border border-slate-200 p-2">Engineering Manager — €112k–€155k</li>
                </ul>
              </div>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-slate-200">
              <Image
                src="/images/portrait.jpg"
                alt="Professional reviewing compensation options"
                width={900}
                height={1200}
                className="h-full min-h-[320px] w-full object-cover"
              />
              <p className="absolute bottom-3 left-3 rounded bg-black/55 px-2 py-1 text-sm text-white">
                Better career decisions, faster.
              </p>
            </div>
          </div>
        </section>

        <section id="benefits" className="mt-10 grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Why this matters</h2>
            <p className="mt-3 text-slate-600">
              The same specialist profile can be worth 20–40% more in another company or country.
              Most professionals still rely on generic averages and underestimate their market value.
            </p>
            <p className="mt-3 text-slate-600">
              PayMirror gives you a realistic benchmark you can actually use in negotiations.
            </p>
          </article>

          <article className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">Key benefits</h2>
            <ul className="mt-4 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="rounded-lg border border-slate-200 px-3 py-2 text-slate-700">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </section>

        <section id="how" className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">How it works</h2>
          <ol className="mt-4 grid gap-3 md:grid-cols-3">
            <li className="rounded-xl border border-slate-200 p-4 text-slate-700">
              <span className="text-xs font-semibold text-slate-500">STEP 1</span>
              <p className="mt-1">Upload your CV (PDF/DOCX).</p>
            </li>
            <li className="rounded-xl border border-slate-200 p-4 text-slate-700">
              <span className="text-xs font-semibold text-slate-500">STEP 2</span>
              <p className="mt-1">Add role, level, and location.</p>
            </li>
            <li className="rounded-xl border border-slate-200 p-4 text-slate-700">
              <span className="text-xs font-semibold text-slate-500">STEP 3</span>
              <p className="mt-1">Get your personalized salary range estimate.</p>
            </li>
          </ol>
        </section>

        <section id="faq" className="mt-10 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">FAQ</h2>
          <div className="mt-4 space-y-4">
            {faq.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 p-4">
                <h3 className="font-medium">{item.q}</h3>
                <p className="mt-1 text-slate-600">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 rounded-2xl bg-slate-950 p-8 text-center text-white shadow-sm">
          <h2 className="text-3xl font-semibold">Check if you’re undervaluing yourself</h2>
          <p className="mt-2 text-slate-300">Get your estimate in ~3 minutes.</p>
          <button className="mt-5 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900">
            Get my estimate
          </button>
        </section>

        <footer className="mt-8 pb-8 text-center text-xs text-slate-500">
          Images sourced from Unsplash (free use). Built with Next.js.
        </footer>
      </main>
    </div>
  );
}
