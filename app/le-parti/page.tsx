import type { Metadata } from 'next'
import Histoire from '@/components/sections/Histoire'
import Dirigeants from '@/components/sections/Dirigeants'
import Diaspora from '@/components/sections/Diaspora'
import Statuts from '@/components/sections/Statuts'

export const metadata: Metadata = {
  title: 'Le Parti — MRD Djibouti',
  description:
    "Découvrez l'histoire, les dirigeants, la présence internationale et les statuts du Mouvement pour le Renouveau Démocratique et le Développement.",
}

export default function LePartiPage() {
  return (
    <>
      <section className="bg-navy py-16 px-4 text-white">
        <div className="container mx-auto max-w-4xl">
          <span className="text-sm font-medium uppercase tracking-widest text-white/60">
            Qui sommes-nous
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Le Parti
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
            Fondé en 1992, le MRD est le premier parti d&apos;opposition à Djibouti.
            Trente ans de résistance démocratique au service du peuple djiboutien.
          </p>
          <nav className="mt-8 flex flex-wrap gap-3 text-sm">
            {[
              { href: '#histoire', label: 'Histoire' },
              { href: '#dirigeants', label: 'Dirigeants' },
              { href: '#diaspora', label: 'MRD Monde' },
              { href: '#statuts', label: 'Statuts' },
            ].map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-white/80 transition-colors hover:bg-white/20 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <Histoire />
      <Dirigeants />
      <Diaspora />
      <Statuts />
    </>
  )
}
