import { stats } from '../data/content'
import { Icon } from './ui'

export default function Hero() {
  return (
    <section className="relative retro-pattern bg-fest-cream border-b-[2.5px] border-fest-black pt-16 pb-20 lg:pt-24 lg:pb-28 overflow-hidden">
      <div className="absolute -top-6 -right-6 w-36 h-36 bg-fest-yellow/60 rounded-full border-2 border-dashed border-fest-black pointer-events-none hidden lg:flex items-center justify-center font-mono font-bold text-xs rotate-12 text-center p-3">
        LEARN
        <br />
        BUILD
        <br />
        INNOVATE
      </div>
      <div className="absolute bottom-10 left-6 pointer-events-none hidden xl:block font-mono text-[10px] text-zinc-400 select-none">
        01001001 01000101 01000101 01000101
        <br />
        -----------------------------
        <br />
        &gt; git checkout -b student-innovation
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative">
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white font-mono text-xs font-bold retro-border retro-shadow-sm -rotate-2">
            <span className="w-2.5 h-2.5 bg-fest-coral rounded-full" />
            BUILD. COMMIT. EMPOWER.
          </div>
          <div className="inline-flex items-center px-3 py-1 bg-fest-mint font-mono text-xs font-extrabold retro-border retro-shadow-sm rotate-2">
            ★ ABV-IIITM GWALIOR
          </div>
          <div className="hidden sm:inline-flex items-center px-3 py-1 bg-fest-cyan font-mono text-xs font-bold retro-border retro-shadow-sm -rotate-1">
            &gt; OPEN TO ALL BRANCHES
          </div>
        </div>

        <div className="text-center max-w-4xl mx-auto relative">
          <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-fest-dark uppercase leading-[1.05]">
            Advancing Technology,{' '}
            <span className="inline-block bg-fest-yellow px-3 py-1 retro-border retro-shadow rotate-1 mx-1 my-1">Engineering</span>{' '}
            &amp; Student Innovation.
          </h1>
          <div className="hidden md:block absolute -top-4 -left-12 -rotate-12">
            <span className="bg-fest-coral text-white font-mono font-bold text-xs px-2.5 py-1 retro-border retro-shadow-sm">git merge ieee/future</span>
          </div>
          <div className="hidden md:block absolute top-1/2 -right-10 rotate-[8deg]">
            <span className="bg-fest-purple text-white font-mono font-bold text-xs px-2.5 py-1 retro-border retro-shadow-sm">MP SECTION // R10</span>
          </div>
        </div>

        <div className="mt-8 max-w-2xl mx-auto bg-white retro-border retro-shadow p-4 sm:p-5 font-mono text-sm">
          <div className="flex items-center gap-1.5 pb-3 border-b-2 border-fest-black mb-3">
            <span className="w-3 h-3 rounded-full bg-fest-coral retro-border" />
            <span className="w-3 h-3 rounded-full bg-fest-yellow retro-border" />
            <span className="w-3 h-3 rounded-full bg-fest-mint retro-border" />
            <span className="text-xs text-zinc-500 font-bold ml-2 truncate">ieee-sb@iiitm: ~/mission</span>
          </div>
          <p className="leading-relaxed font-sans text-sm sm:text-base">
            Welcome to the IEEE Student Branch of ABV-IIITM Gwalior. We bridge classroom engineering with hands-on workshops, research,
            hackathons, conferences and mentorship from the global IEEE community.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#events"
            className="inline-flex items-center gap-2 px-6 py-4 font-mono text-base font-extrabold text-white bg-fest-coral hover:bg-fest-dark retro-border retro-shadow-lg transition-transform hover:-translate-y-1 hover:-translate-x-1"
          >
            EXPLORE EVENTS <Icon name="arrow_forward" className="text-lg" />
          </a>
          <a
            href="#roadmap"
            className="inline-flex items-center gap-2 px-6 py-4 font-mono text-base font-extrabold bg-fest-yellow hover:bg-white retro-border retro-shadow-lg transition-transform hover:-translate-y-1 hover:-translate-x-1"
          >
            GET INVOLVED <Icon name="code_blocks" className="text-lg" />
          </a>
        </div>

        <div className="mt-14 max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-white p-4 retro-border retro-shadow text-center">
              <div className={`font-display font-bold text-3xl sm:text-4xl ${s.valueClass}`}>{s.value}</div>
              <div className="font-mono text-xs font-bold text-zinc-600 uppercase mt-1">{s.label}</div>
              <div className={`mt-2 text-[10px] font-mono font-bold py-0.5 rounded ${s.tagClass}`}>{s.tag}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
