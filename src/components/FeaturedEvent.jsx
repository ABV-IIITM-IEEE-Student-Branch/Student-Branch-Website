import { useEffect, useState } from 'react'
import { featuredEvent as ev } from '../data/content'
import { Icon } from './ui'

function useCountdown(target) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])
  const diff = Math.max(0, new Date(target).getTime() - now)
  return {
    days: Math.floor(diff / 86_400_000),
    hours: Math.floor((diff / 3_600_000) % 24),
    minutes: Math.floor((diff / 60_000) % 60),
  }
}

const pad = (n) => String(n).padStart(2, '0')

export default function FeaturedEvent() {
  const { days, hours, minutes } = useCountdown(ev.startsAt)

  return (
    <section id="events" className="bg-fest-sand border-y-[2.5px] border-fest-black py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 pb-3 border-b-2 border-fest-black">
          <div className="flex items-center gap-3">
            <span className="w-3.5 h-3.5 bg-fest-coral rounded-full animate-ping" />
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-fest-dark uppercase tracking-tight">Featured Event Spotlight</h2>
          </div>
          <a href={ev.url} target="_blank" rel="noopener noreferrer" className="font-mono text-xs font-bold hover:text-fest-coral underline mt-2 sm:mt-0 flex items-center gap-1">
            EVENT WEBSITE <Icon name="arrow_forward" className="text-sm" />
          </a>
        </div>

        <div className="bg-white retro-border retro-shadow-lg p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between pb-4 border-b-2 border-fest-black gap-3 mb-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 bg-fest-coral text-white font-mono font-bold text-xs retro-border">{ev.tags[0]}</span>
              <span className="px-2.5 py-1 bg-fest-yellow font-mono font-bold text-xs retro-border">{ev.tags[1]}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono text-xs font-bold" aria-label={`Starts in ${days} days, ${hours} hours, ${minutes} minutes`}>
              <span className="text-zinc-500 mr-1">STARTS IN:</span>
              <span className="bg-fest-dark text-fest-yellow px-2 py-1 retro-border">{days}D</span>
              <span>:</span>
              <span className="bg-fest-dark text-fest-cyan px-2 py-1 retro-border">{pad(hours)}H</span>
              <span>:</span>
              <span className="bg-fest-dark text-fest-mint px-2 py-1 retro-border">{pad(minutes)}M</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono font-bold text-zinc-600 mb-3">
                <span className="flex items-center gap-1">
                  <Icon name="calendar_month" className="text-sm text-fest-coral" /> {ev.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Icon name="location_on" className="text-sm text-fest-blue" /> {ev.venue}
                </span>
              </div>
              <h3 className="font-display font-bold text-2xl sm:text-4xl text-fest-dark uppercase tracking-tight leading-tight">{ev.title}</h3>
              <p className="text-zinc-700 text-sm sm:text-base leading-relaxed mt-4">{ev.body}</p>
              <div className="flex flex-wrap gap-2 mt-6">
                {ev.topics.map((t) => (
                  <span key={t} className="px-3 py-1 bg-fest-sand font-mono text-xs font-bold retro-border">{t}</span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-4 bg-fest-cream p-6 retro-border retro-shadow flex flex-col gap-4">
              <div className="font-mono text-xs font-bold text-zinc-500 uppercase">AUTHORS & ATTENDEES // PASS #001</div>
              <div className="text-2xl font-display font-bold text-fest-dark">{ev.cardTitle}</div>
              <p className="text-xs text-zinc-600 leading-relaxed">{ev.cardBody}</p>
              <a
                href={ev.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-3 px-4 bg-fest-coral hover:bg-fest-dark text-white font-mono text-sm font-extrabold retro-border retro-shadow transition-transform hover:-translate-y-0.5"
              >
                {ev.cta} <Icon name="open_in_new" className="text-base" />
              </a>
              <div className="font-mono text-[11px] text-center text-zinc-500 flex items-center justify-center gap-1">
                <Icon name="verified" className="text-xs text-fest-mint" /> IEEE International Conference
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
