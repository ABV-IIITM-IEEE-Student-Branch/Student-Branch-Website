import { useState } from 'react'
import sbLogo from '../assets/logos/abv-iiitm-ieee-sb.png'
import { navLinks, tickerItems } from '../data/content'
import { Icon } from './ui'

function Ticker() {
  // Rendered twice so the marquee loops seamlessly.
  const line = tickerItems.map((t) => `>> ${t}`).join('   ')
  return (
    <aside
      aria-label="Announcements"
      className="bg-fest-dark text-fest-cream border-b-2 border-fest-black py-1.5 px-4 font-mono text-xs flex items-center gap-4 overflow-hidden"
    >
      <span className="shrink-0 inline-flex items-center gap-1.5 bg-fest-coral text-white font-bold px-2 py-0.5 rounded text-[11px] retro-border">
        <span className="w-2 h-2 rounded-full bg-fest-yellow animate-ping" /> LIVE
      </span>
      <div className="flex-1 overflow-hidden">
        <div className="flex w-max animate-marquee font-bold tracking-wide whitespace-pre">
          <span className="pr-12">{line}</span>
          <span className="pr-12" aria-hidden="true">{line}</span>
        </div>
      </div>
      <span className="hidden md:inline shrink-0 text-[11px] text-fest-mint font-bold">STATUS: BRANCH READY ●</span>
    </aside>
  )
}

export default function Header() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Ticker />
      <header className="sticky top-0 z-50 bg-fest-cream/95 backdrop-blur-md border-b-[2.5px] border-fest-black">
        <div className="max-w-7xl mx-auto h-20 px-4 sm:px-8 flex items-center justify-between gap-4">
          <a href="#top" className="flex items-center gap-3 group min-w-0">
            <div className="bg-white retro-border retro-shadow-sm px-2 py-1 group-hover:-rotate-2 transition-transform shrink-0">
              <img src={sbLogo} alt="ABV-IIITM IEEE Student Branch" className="h-9 sm:h-10 w-auto" />
            </div>
            <div className="hidden sm:flex flex-col min-w-0">
              <span className="font-display font-bold text-lg tracking-tight text-fest-dark group-hover:text-fest-coral transition-colors leading-tight">
                IEEE STUDENT BRANCH
              </span>
              <span className="text-xs font-mono font-semibold text-zinc-600">
                <span className="text-fest-blue font-bold">ABV-IIITM</span> • GWALIOR
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-2 text-sm font-mono font-bold" aria-label="Primary">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className={
                  i === 0
                    ? 'px-3.5 py-1.5 bg-fest-yellow retro-border retro-shadow-sm hover:-translate-y-0.5 transition-all'
                    : 'px-3.5 py-1.5 bg-white retro-border hover:bg-fest-sand hover:retro-shadow-sm transition-all'
                }
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#join"
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 font-mono text-sm font-bold text-white bg-fest-coral hover:bg-fest-dark retro-border retro-shadow transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none"
            >
              JOIN IEEE <Icon name="terminal" className="text-base" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden w-10 h-10 bg-white retro-border retro-shadow-sm flex items-center justify-center"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Toggle menu"
            >
              <Icon name={open ? 'close' : 'menu'} />
            </button>
          </div>
        </div>

        {open && (
          <nav id="mobile-nav" className="lg:hidden border-t-2 border-fest-black bg-fest-cream px-4 py-4 grid grid-cols-2 gap-2 font-mono text-sm font-bold">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="px-3 py-2 bg-white retro-border hover:bg-fest-yellow">
                {l.label}
              </a>
            ))}
            <a href="#join" onClick={() => setOpen(false)} className="col-span-2 px-3 py-2 text-center text-white bg-fest-coral retro-border retro-shadow-sm">
              JOIN IEEE //
            </a>
          </nav>
        )}
      </header>
    </>
  )
}
