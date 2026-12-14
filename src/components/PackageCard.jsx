import { repoUrl } from '../data/packages.js'

const roleStyles = {
  server: 'bg-brge-500/15 text-brge-200 border-brge-400/30',
  client: 'bg-indigo-500/15 text-indigo-200 border-indigo-400/30',
  helper: 'bg-amber-500/15 text-amber-200 border-amber-400/30',
  infra: 'bg-slate-500/15 text-slate-300 border-slate-400/30',
}

// A family's paper and online book, as rows above its repositories.
const docLinks = (family) =>
  [
    family.paper && { kind: 'paper', url: family.paper.url, title: family.paper.title, label: family.paper.authors, note: family.paper.venue },
    family.book && { kind: 'book', url: family.book.url, title: family.book.title, label: family.book.label, note: family.book.note },
  ].filter(Boolean)

export default function PackageCard({ family }) {
  return (
    <article
      id={family.id}
      className="group flex flex-col rounded-2xl border border-white/10 bg-ink-800/50 p-6 transition hover:border-brge-400/40 hover:bg-ink-800"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-white">{family.title}</h3>
          <span className="text-xs font-medium uppercase tracking-wide text-brge-300/80">
            {family.tagline}
          </span>
        </div>
        {family.logo &&
          (family.logo.light ? (
            <div className="flex h-10 shrink-0 items-center rounded-md bg-white px-2.5">
              <img
                src={`${import.meta.env.BASE_URL}${family.logo.src}`}
                alt=""
                className="h-5 w-auto object-contain"
              />
            </div>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${family.logo.src}`}
              alt=""
              className="h-11 w-auto shrink-0 object-contain drop-shadow"
            />
          ))}
      </div>

      <p className="mb-5 text-sm leading-relaxed text-slate-300">{family.description}</p>

      <ul className="mt-auto space-y-2">
        {docLinks(family).map((link) => (
          <li key={link.kind}>
            <a
              href={link.url}
              target="_blank"
              rel="noreferrer"
              title={link.title}
              className="flex items-center gap-2 rounded-lg border border-brge-400/20 bg-brge-400/[0.07] px-3 py-2 transition hover:border-brge-400/40 hover:bg-brge-400/10"
            >
              <span className="shrink-0 rounded border border-brge-400/30 bg-brge-500/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-brge-200">
                {link.kind}
              </span>
              <span className="text-sm font-medium text-brge-200">{link.label}</span>
              <span className="truncate text-xs italic text-slate-400">{link.note}</span>
              <svg
                className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-brge-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
        {family.repos.map((repo) => (
          <li key={repo.name}>
            <a
              href={repoUrl(repo.name)}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/5 bg-white/[0.03] px-3 py-2 transition hover:border-white/15 hover:bg-white/[0.06]"
            >
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[10px] font-semibold uppercase ${roleStyles[repo.role]}`}
              >
                {repo.role}
              </span>
              <code className="text-sm font-medium text-brge-200 group-hover:text-brge-100">
                {repo.name}
              </code>
              <span className="truncate text-xs text-slate-400">{repo.desc}</span>
              <svg
                className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-500 transition group-hover:text-brge-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M7 17 17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </li>
        ))}
      </ul>
    </article>
  )
}
