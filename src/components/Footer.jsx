import { orgUrl } from '../data/packages.js'

const base = import.meta.env.BASE_URL

const logos = [
  { src: `${base}logos/datashield.png`, alt: 'DataSHIELD', href: 'https://www.datashield.org/' },
  { src: `${base}logos/brge.png`, alt: 'BRGE', href: 'https://brge.isglobal.org/' },
  { src: `${base}logos/isglobal.png`, alt: 'ISGlobal', href: 'https://www.isglobal.org/' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-ink-900">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-8 sm:flex-row sm:justify-between">
        <div className="text-center sm:text-left">
          <p className="text-sm font-semibold text-white">DataSHIELD BRGE Ecosystem</p>
          <p className="mt-1 text-xs text-slate-400">
            Maintained by the Bioinformatics Research Group in Epidemiology, ISGlobal ·{' '}
            <a href={orgUrl} target="_blank" rel="noreferrer" className="text-brge-300 hover:text-brge-200">
              GitHub
            </a>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {logos.map((logo) => (
            <a
              key={logo.alt}
              href={logo.href}
              target="_blank"
              rel="noreferrer"
              title={logo.alt}
              className="flex items-center rounded-lg bg-white px-4 py-2.5 shadow-sm transition hover:shadow-md"
            >
              <img src={logo.src} alt={logo.alt} className="h-7 w-auto object-contain" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
