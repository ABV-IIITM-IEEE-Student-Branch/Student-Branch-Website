import sbLogo from '../assets/logos/abv-iiitm-ieee-sb.png'
import { branch, footerLinks, navLinks } from '../data/content'
import { Icon } from './ui'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="bg-fest-cream border-t-[2.5px] border-fest-black pt-16 pb-12 font-mono text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 flex flex-col gap-3">
            <img src={sbLogo} alt="ABV-IIITM IEEE Student Branch" className="h-12 w-auto self-start" />
            <p className="text-xs text-zinc-600 leading-relaxed max-w-sm font-sans">
              Advancing technology for humanity at {branch.instituteFull}. Fostering student research, software, hardware, and leadership.
            </p>
            <div className="font-bold text-fest-coral mt-1">
              // {branch.section} • {branch.region}
            </div>
          </div>

          <div className="flex flex-col gap-2 font-bold">
            <span className="uppercase text-zinc-500 mb-1">~/QUICK_LINKS</span>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-fest-coral hover:underline">
                ./{l.label.slice(1)}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2 font-bold">
            <span className="uppercase text-zinc-500 mb-1">~/IEEE_GLOBAL</span>
            {footerLinks.global.map((l) => (
              <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-fest-coral hover:underline">
                {l.label}
              </a>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="uppercase text-zinc-500 font-bold mb-1">~/CONNECT</span>
            <a href={`mailto:${branch.email}`} className="text-zinc-600 hover:text-fest-coral">
              {branch.email}
            </a>
            <span className="text-zinc-600 leading-relaxed">{branch.address}</span>
            <div className="flex items-center gap-2 pt-2">
              {/* TODO: point these at the branch's GitHub / LinkedIn */}
              <a href="#" title="GitHub" className="w-8 h-8 bg-white hover:bg-fest-yellow retro-border retro-shadow-sm flex items-center justify-center transition-colors">
                <Icon name="code" className="text-sm" />
              </a>
              <a href="#" title="LinkedIn" className="w-8 h-8 bg-white hover:bg-fest-cyan retro-border retro-shadow-sm flex items-center justify-center transition-colors">
                <Icon name="hub" className="text-sm" />
              </a>
              <a href={`mailto:${branch.email}`} title="Email" className="w-8 h-8 bg-white hover:bg-fest-coral hover:text-white retro-border retro-shadow-sm flex items-center justify-center transition-colors">
                <Icon name="mail" className="text-sm" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t-2 border-fest-black flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-zinc-600">
          <div>© {year} IEEE Student Branch, ABV-IIITM Gwalior.</div>
          <div className="flex items-center gap-3 font-bold">
            <a href="https://www.ieee.org/about/corporate/governance/p7-8.html" target="_blank" rel="noopener noreferrer" className="hover:text-fest-coral hover:underline">
              [Code_of_Ethics]
            </a>
            <span>•</span>
            <a href="https://www.ieee.org/security-privacy.html" target="_blank" rel="noopener noreferrer" className="hover:text-fest-coral hover:underline">
              [Privacy]
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
