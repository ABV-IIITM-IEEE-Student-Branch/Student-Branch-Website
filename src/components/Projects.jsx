import { projects } from '../data/content'
import { Chip, Icon, SectionTag, SectionTitle } from './ui'

export default function Projects() {
  return (
    <section id="projects" className="bg-white border-t-[2.5px] border-fest-black py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <SectionTag className="bg-fest-coral text-white">STUDENT REPOSITORIES // OPEN RESEARCH</SectionTag>
            <SectionTitle>Community Code &amp; Hardware</SectionTitle>
          </div>
          <a
            href="#"
            className="self-start md:self-auto inline-flex items-center gap-1.5 font-mono text-xs font-extrabold bg-fest-yellow px-3 py-1.5 retro-border retro-shadow-sm hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all mt-4 md:mt-0"
          >
            VIEW ALL ON GITHUB <Icon name="open_in_new" className="text-sm" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p) => (
            <article key={p.title} className="bg-fest-cream retro-border retro-shadow p-6 flex flex-col justify-between hover:-translate-y-1 transition-transform">
              <div>
                <div className="flex items-center justify-between gap-2 pb-3 border-b-2 border-fest-black mb-3">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold truncate">
                    <Icon name="folder_open" className="text-sm" /> {p.repo}
                  </span>
                  <span className={`shrink-0 px-2 py-0.5 font-mono text-[10px] font-extrabold retro-border ${p.statusClass}`}>{p.status}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-fest-dark uppercase mb-2">{p.title}</h3>
                <p className="text-xs text-zinc-700 leading-relaxed mb-4">{p.body}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.stack.map((t, i) => (
                    <Chip key={t}>{i === 0 ? `● ${t}` : t}</Chip>
                  ))}
                </div>
              </div>
              <div className="pt-3 border-t-2 border-fest-black flex items-center justify-between font-mono text-xs font-bold">
                <span className="text-zinc-600 flex items-center gap-1">
                  <Icon name="commit" className="text-sm" /> {p.commits}
                </span>
                <a href={p.link.href} className="text-fest-coral hover:underline">
                  {p.link.label}
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
