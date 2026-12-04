import { steps } from '../data/content'
import { SectionTag, SectionTitle } from './ui'

export default function Roadmap() {
  return (
    <section id="roadmap" className="py-16 lg:py-20 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 border-b-[2.5px] border-fest-black pb-4">
        <div>
          <SectionTag>BRANCH_PROTOCOL // HOW IT WORKS</SectionTag>
          <SectionTitle>Get Involved in 4 Steps</SectionTitle>
        </div>
        <span className="font-mono text-xs font-bold text-zinc-600 mt-2 md:mt-0">EVERY STUDENT WELCOME // ZERO PREREQUISITES</span>
      </div>

      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s, i) => {
          const n = String(i + 1).padStart(2, '0')
          return (
            <li key={s.title} className="bg-white p-6 retro-border retro-shadow relative flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div className={`absolute -top-3.5 -right-2 font-mono font-black text-xs px-2 py-0.5 retro-border ${s.badge}`}>STEP_{n}</div>
              <div>
                <div className="w-12 h-12 bg-fest-sand retro-border flex items-center justify-center font-mono font-bold text-xl mb-4">{n}</div>
                <h3 className="font-display font-bold text-lg text-fest-dark uppercase mb-2">{s.title}</h3>
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">{s.body}</p>
              </div>
              <div className={`pt-3 border-t-2 border-dashed border-zinc-200 font-mono text-[11px] font-bold ${s.cmdClass}`}>{s.cmd}</div>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
