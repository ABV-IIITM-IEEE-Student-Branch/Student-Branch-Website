import { branch, perks } from '../data/content'
import { Icon } from './ui'

export default function Join() {
  return (
    <section id="join" className="py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-8">
      <div className="bg-fest-dark text-fest-cream retro-border retro-shadow-lg p-8 sm:p-12 lg:p-16 relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 font-mono text-6xl text-zinc-800 font-black select-none pointer-events-none opacity-40">
          /* IEEE */
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-fest-coral text-white font-mono text-xs font-bold px-2 py-0.5 retro-border">MEMBERSHIP & PERKS</span>
              <span className="bg-fest-yellow text-fest-dark font-mono text-xs font-bold px-2 py-0.5 retro-border">GLOBAL NETWORK</span>
            </div>
            <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white leading-tight">
              Join the Global Network. Unlock Perks.
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              IEEE is the world's largest technical professional organization. As a student member you get world-class academic resources,
              scholarships, and a network of engineers and researchers across the globe.
            </p>
            <ul className="space-y-3 font-mono text-xs sm:text-sm text-zinc-200">
              {perks.map((p) => (
                <li key={p.text} className="flex items-start gap-2.5">
                  <span className={`font-bold ${p.color}`}>&gt;&gt;</span>
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-fest-cream text-fest-black p-6 sm:p-8 retro-border retro-shadow-sm flex flex-col gap-5 text-center">
            <div className="border-b-2 border-fest-black pb-4">
              <span className="text-xs font-mono font-bold text-zinc-600 uppercase tracking-widest">STUDENT MEMBERSHIP</span>
              <div className="text-3xl sm:text-4xl font-display font-bold text-fest-dark mt-1">Discounted Student Dues</div>
              <p className="text-xs font-mono text-zinc-600 mt-2">Branch events, workshops & society access included</p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href="https://www.ieee.org/membership/join/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center py-3.5 px-4 text-sm font-mono font-extrabold text-white bg-fest-coral hover:bg-fest-dark retro-border retro-shadow transition-transform hover:-translate-y-0.5"
              >
                REGISTER ON IEEE.ORG &gt;&gt;
              </a>
              <span className="text-[11px] font-mono text-zinc-600 font-bold bg-fest-sand py-1 retro-border">
                SELECT BRANCH: {branch.institute.toUpperCase()}
              </span>
            </div>
            <a href={`mailto:${branch.email}`} className="pt-2 text-xs font-mono text-zinc-600 hover:text-fest-coral flex items-center justify-center gap-1.5">
              <Icon name="mail" className="text-sm text-fest-coral" /> Need help? Contact the branch
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
