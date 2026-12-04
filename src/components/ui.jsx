export function Icon({ name, className = '' }) {
  return (
    <span className={`material-symbols-outlined ${className}`} aria-hidden="true">
      {name}
    </span>
  )
}

export function SectionTag({ children, className = 'bg-fest-cyan' }) {
  return (
    <div className={`inline-block font-mono text-xs font-bold px-2 py-0.5 retro-border mb-2 ${className}`}>
      {children}
    </div>
  )
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2 className={`font-display font-bold text-3xl sm:text-4xl text-fest-dark uppercase tracking-tight ${className}`}>
      {children}
    </h2>
  )
}

export function Chip({ children, className = 'bg-white' }) {
  return (
    <span className={`text-[11px] font-mono font-bold text-fest-dark px-2 py-0.5 retro-border ${className}`}>
      {children}
    </span>
  )
}
