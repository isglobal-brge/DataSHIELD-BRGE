import { orgUrl } from '../data/packages.js'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-900/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-3">
          <img src={`${import.meta.env.BASE_URL}favicon.svg`} alt="" className="h-8 w-8" />
          <span className="text-sm font-semibold tracking-tight text-white sm:text-base">
            DataSHIELD <span className="text-brge-300">BRGE</span>
          </span>
        </a>
        <nav className="flex items-center gap-5 text-sm text-slate-300">
          <a href="#ecosystem" className="hidden hover:text-white sm:inline">
            Ecosystem
          </a>
          <a href="#about" className="hidden hover:text-white sm:inline">
            About
          </a>
          <a
            href={orgUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-md bg-brge-600 px-3 py-1.5 font-medium text-white transition hover:bg-brge-500"
          >
            GitHub
          </a>
        </nav>
      </div>
    </header>
  )
}
