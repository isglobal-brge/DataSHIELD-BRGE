import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import PackageCard from './components/PackageCard.jsx'
import Footer from './components/Footer.jsx'
import { families } from './data/packages.js'

export default function App() {
  return (
    <div className="min-h-screen bg-ink-900 text-slate-100 antialiased">
      <Header />
      <main>
        <Hero />

        <section id="ecosystem" className="mx-auto max-w-6xl px-6 py-16">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-white">The ecosystem</h2>
            <p className="mt-3 text-slate-300">
              Each domain ships a <strong className="text-brge-200">server-side</strong> package
              (installed on the data-owning DataSHIELD/Opal node) and a{' '}
              <strong className="text-indigo-200">client-side</strong> companion (the analyst-facing
              R API), plus any helper or infrastructure repositories.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {families.map((family) => (
              <PackageCard key={family.id} family={family} />
            ))}
          </div>
        </section>

        <section id="about" className="border-t border-white/10 bg-ink-800/40">
          <div className="mx-auto max-w-6xl px-6 py-16">
            <h2 className="text-3xl font-bold tracking-tight text-white">About</h2>
            <div className="mt-6 grid gap-8 md:grid-cols-2">
              <p className="text-slate-300">
                <strong className="text-white">DataSHIELD</strong> is an open-source platform for
                federated, privacy-preserving analysis: code travels to the data, only
                non-disclosive aggregate results travel back. Sensitive individual-level records
                never leave the institution that holds them.
              </p>
              <p className="text-slate-300">
                The <strong className="text-white">BRGE</strong> at ISGlobal develops and maintains
                this family of DataSHIELD extension packages, bringing advanced
                omics, exposome, imaging and machine-learning methods to the federated setting for
                large-scale epidemiological research.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
