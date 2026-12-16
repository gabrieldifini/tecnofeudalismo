type ImageAsset = {
  src: string
  credit: string
  sourceUrl: string
  license: string
  licenseUrl?: string
}

export function Placeholder({ label, className = '', src }: { label: string; className?: string; src?: string }) {
  return (
    <div className={`ph ${src ? 'has-image' : ''} ${className}`} role={src ? undefined : 'img'} aria-label={src ? undefined : label}>
      {src ? <img className="ph-image" src={src} alt={label} loading="lazy" decoding="async" /> : <span className="mono">{label}</span>}
    </div>
  )
}

export function Credit({ children, sourceUrl, license, licenseUrl }: { children: string; sourceUrl?: string; license?: string; licenseUrl?: string }) {
  return (
    <p className="credit mono">
      {sourceUrl ? <a href={sourceUrl} target="_blank" rel="noreferrer">{children}</a> : children}
      {license && <><span aria-hidden="true"> / </span>{licenseUrl ? <a href={licenseUrl} target="_blank" rel="noreferrer">{license}</a> : license}</>}
    </p>
  )
}

export function ImagePanel({ label, className = '', asset }: { label: string; className?: string; asset: ImageAsset }) {
  return (
    <>
      <Placeholder label={label} src={asset.src} className={className} />
      <Credit sourceUrl={asset.sourceUrl} license={asset.license} licenseUrl={asset.licenseUrl}>{asset.credit}</Credit>
    </>
  )
}
