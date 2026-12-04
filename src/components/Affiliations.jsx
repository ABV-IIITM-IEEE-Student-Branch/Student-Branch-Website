import sbLogo from '../assets/logos/abv-iiitm-ieee-sb.png'
import iiitmLogo from '../assets/logos/abv-iiitm.png'
import mpLogo from '../assets/logos/ieee-mp-section.png'

const logos = [
  { src: sbLogo, alt: 'ABV-IIITM IEEE Student Branch', label: 'STUDENT BRANCH' },
  { src: iiitmLogo, alt: 'ABV-IIITM Gwalior', label: 'HOST INSTITUTE' },
  { src: mpLogo, alt: 'IEEE Madhya Pradesh Section', label: 'IEEE SECTION' },
]

export default function Affiliations() {
  return (
    <section aria-label="Affiliations" className="bg-fest-sand border-y-[2.5px] border-fest-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <p className="text-center font-mono text-2xl font-bold text-zinc-800 mb-8"> PROUDLY AFFILIATED WITH</p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {logos.map((l) => (
            <div key={l.alt} className="bg-white retro-border retro-shadow flex flex-col hover:-translate-y-1 transition-transform">
              <div className="h-32 flex items-center justify-center p-5">
                <img src={l.src} alt={l.alt} className="max-h-full max-w-full object-contain" loading="lazy" />
              </div>
              <div className="border-t-2 border-fest-black bg-fest-cream px-3 py-1.5 font-mono text-[11px] font-bold text-center">{l.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
