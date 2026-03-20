import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Nav */}
      <nav className="border-b border-slate-700/50 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🏠</span>
            <span className="text-xl font-bold">TaxAppeal</span>
          </div>
          <Link
            href="/analyze"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg font-medium transition"
          >
            Analyze My Assessment →
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <div className="inline-block bg-red-500/10 border border-red-500/30 text-red-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
          ⚠️ 35% of property assessments contain errors
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6">
          You&apos;re Probably{' '}
          <span className="text-red-400">Overpaying</span>{' '}
          Property Taxes
        </h1>
        <p className="text-xl text-slate-300 max-w-3xl mx-auto mb-8">
          The average successful appeal saves homeowners{' '}
          <span className="text-emerald-400 font-bold">$1,000–$3,000 per year</span>.
          Lawyers charge $300–$500 for what we do for $14.99.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/analyze"
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition shadow-lg shadow-emerald-500/25"
          >
            Free Assessment Analysis →
          </Link>
          <a
            href="#how-it-works"
            className="border border-slate-500 hover:border-slate-400 text-slate-300 px-8 py-4 rounded-xl text-lg font-medium transition"
          >
            How It Works
          </a>
        </div>
        <p className="text-sm text-slate-500 mt-4">
          Free analysis. Pay only if you want the professional appeal package.
        </p>
      </section>

      {/* Stats */}
      <section className="bg-slate-800/50 border-y border-slate-700/50 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-extrabold text-emerald-400">85M+</div>
            <div className="text-slate-400 text-sm mt-1">US Homeowners</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-red-400">35%</div>
            <div className="text-slate-400 text-sm mt-1">Overassessed</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-amber-400">40%</div>
            <div className="text-slate-400 text-sm mt-1">Appeal Success Rate</div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-emerald-400">$1K–$3K</div>
            <div className="text-slate-400 text-sm mt-1">Avg Annual Savings</div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-3">1. Free Analysis</h3>
            <p className="text-slate-400">
              Enter your property details and assessed value. We instantly compare against
              local market data and tell you if you&apos;re overpaying.
            </p>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-4">📋</div>
            <h3 className="text-xl font-bold mb-3">2. Get Your State Guide</h3>
            <p className="text-slate-400">
              Every state has different appeal deadlines, forms, and processes.
              We give you the exact steps for your state — statutes, bodies, evidence types.
            </p>
          </div>
          <div className="bg-slate-800/60 border border-slate-700/50 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-4">✉️</div>
            <h3 className="text-xl font-bold mb-3">3. Professional Appeal Letter</h3>
            <p className="text-slate-400">
              For $14.99, get a lawyer-quality appeal letter with your state&apos;s legal citations,
              comparable sales analysis, and filing instructions. Save $300+ vs hiring an attorney.
            </p>
          </div>
        </div>
      </section>

      {/* Why Appeal */}
      <section className="bg-slate-800/30 py-20">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Why Most People Don&apos;t Appeal (And Why They Should)</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <span className="text-red-400 text-2xl mt-1">✗</span>
              <div>
                <h3 className="font-bold text-lg">&quot;I don&apos;t know how to appeal&quot;</h3>
                <p className="text-slate-400">Every state has a process. Most are free to file. We give you the exact steps, deadlines, and forms.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-red-400 text-2xl mt-1">✗</span>
              <div>
                <h3 className="font-bold text-lg">&quot;I need a lawyer&quot;</h3>
                <p className="text-slate-400">Most property tax appeals are handled by homeowners themselves. Appeal boards are designed for regular people, not attorneys.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-red-400 text-2xl mt-1">✗</span>
              <div>
                <h3 className="font-bold text-lg">&quot;It won&apos;t make a difference&quot;</h3>
                <p className="text-slate-400">40% of appeals succeed. In Texas, 60-70% of protests result in a reduction. The odds are in your favor.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="text-red-400 text-2xl mt-1">✗</span>
              <div>
                <h3 className="font-bold text-lg">&quot;They might raise my taxes if I appeal&quot;</h3>
                <p className="text-slate-400">In most states, your assessment cannot be increased as a result of filing an appeal. You have nothing to lose.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State Coverage */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold mb-4">All 50 States + DC Covered</h2>
        <p className="text-slate-400 text-lg mb-8">
          State-specific deadlines, appeal bodies, legal citations, homestead exemptions, and filing procedures.
        </p>
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {['AL','AK','AZ','AR','CA','CO','CT','DE','DC','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'].map(st => (
            <span key={st} className="bg-slate-800 border border-slate-700 text-slate-300 px-3 py-1 rounded text-sm font-mono">
              {st}
            </span>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-emerald-900/20 border-y border-emerald-500/20 py-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Simple Pricing</h2>
          <p className="text-slate-400 text-lg mb-12">Free analysis. Pay only for the professional appeal package.</p>
          <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-2">Free Analysis</h3>
              <div className="text-4xl font-extrabold mb-4">$0</div>
              <ul className="text-left text-slate-400 space-y-3 mb-6">
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Assessment fairness check</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Overassessment percentage</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Potential annual savings</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> State-specific appeal guide</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Deadline & filing info</li>
              </ul>
              <Link
                href="/analyze"
                className="block bg-slate-700 hover:bg-slate-600 text-white py-3 rounded-lg font-medium transition"
              >
                Start Free Analysis
              </Link>
            </div>
            <div className="bg-slate-800/60 border-2 border-emerald-500 rounded-2xl p-8 relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-white text-sm font-bold px-4 py-1 rounded-full">
                BEST VALUE
              </div>
              <h3 className="text-xl font-bold mb-2">Appeal Package</h3>
              <div className="text-4xl font-extrabold mb-1">$14.99</div>
              <div className="text-slate-500 text-sm mb-4">one-time payment</div>
              <ul className="text-left text-slate-400 space-y-3 mb-6">
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Everything in Free</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Professional appeal letter</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> State legal citations</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Comparable sales template</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Evidence checklist</li>
                <li className="flex gap-2"><span className="text-emerald-400">✓</span> Filing instructions</li>
              </ul>
              <Link
                href="/analyze"
                className="block bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg font-bold transition"
              >
                Get Your Appeal Package →
              </Link>
              <p className="text-xs text-slate-500 mt-3">Saves $285+ vs hiring a lawyer</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-700/50 py-12 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xl">🏠</span>
            <span className="font-bold">TaxAppeal</span>
            <span className="text-slate-500 text-sm ml-2">Property Tax Assessment Appeals</span>
          </div>
          <p className="text-slate-500 text-sm">
            Not legal advice. Consult a tax professional for your specific situation.
          </p>
        </div>
      </footer>
    </div>
  );
}
