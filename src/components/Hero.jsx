import { orgUrl } from '../data/packages.js'

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(8,145,178,0.35),transparent)]" />
      <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
        <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
          The DataSHIELD{' '}
          <span className="bg-gradient-to-r from-brge-300 to-brge-500 bg-clip-text text-transparent">
            BRGE Ecosystem
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-300">
          A suite of DataSHIELD packages built and maintained by the{' '}
          <strong className="text-white">Bioinformatics Research Group in Epidemiology (BRGE)</strong>{' '}
          at the Barcelona Institute for Global Health (ISGlobal). They extend DataSHIELD with
          domain-specific analyses — omics, exposome, imaging, machine learning and more — so
          researchers can analyse sensitive data <em>where it lives</em>, without it ever leaving
          the data centre.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#ecosystem"
            className="rounded-lg bg-brge-500 px-5 py-3 font-semibold text-ink-900 transition hover:bg-brge-400"
          >
            Explore the packages
          </a>
          <a
            href={orgUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-lg border border-white/15 px-5 py-3 font-semibold text-white transition hover:bg-white/5"
          >
            View on GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
