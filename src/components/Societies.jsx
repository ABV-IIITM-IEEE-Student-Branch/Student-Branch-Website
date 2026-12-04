import { societies } from '../data/content'
import { Icon, SectionTag, SectionTitle } from './ui'

export default function Societies() {
  return (
    <section id="societies" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <SectionTag className="bg-fest-yellow">SPECIALIZED BRANCH CARTRIDGES</SectionTag>
        <SectionTitle>Technical Societies &amp; Affinity Groups</SectionTitle>
        <p className="text-zinc-600 text-sm sm:text-base mt-3">
          Join smaller, focused cohorts centered around your engineering interest. Plug in and ship projects together.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {societies.map((s, i) => (
          <article key={s.name} className="bg-white retro-border retro-shadow flex flex-col justify-between group hover:-translate-y-1.5 transition-transform overflow-hidden">
            <div className={`p-3 border-b-2 border-fest-black flex items-center justify-between font-mono text-xs font-black ${s.header}`}>
              <span>{s.chapter}</span>
              <span className="bg-white text-fest-dark px-1.5 py-0.5 retro-border text-[10px]">SLOT_{String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="p-6 flex-1">
              <div className={`w-12 h-12 bg-fest-sand retro-border flex items-center justify-center mb-4 transition-colors ${s.hover}`}>
                <Icon name={s.icon} className="text-2xl" />
              </div>
              <h3 className="font-display font-bold text-xl text-fest-dark uppercase">{s.name}</h3>
              <p className="text-xs text-zinc-600 leading-relaxed mt-2.5">{s.body}</p>
            </div>
            <div className="p-4 bg-fest-cream border-t-2 border-fest-black flex items-center justify-between font-mono text-xs font-bold">
              <span className="text-zinc-600">{s.members}</span>
              <a href="#join" className="text-fest-coral hover:underline">
                JOIN &gt;&gt;
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
