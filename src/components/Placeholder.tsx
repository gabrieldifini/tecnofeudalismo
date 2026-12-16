/** Espacio para una imagen. Reemplazá <Placeholder/> por <img src=... alt=...> y sumá el crédito en <Credit/>. */
export function Placeholder({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div className={`ph ${className}`} role="img" aria-label={label}>
      <span className="mono">{label}</span>
    </div>
  )
}
export function Credit({ children }: { children: string }) {
  return <p className="credit mono">{children}</p>
}
