import type { Metadata } from 'next'
import ListeActualites from '@/components/sections/ListeActualites'

export const metadata: Metadata = {
  title: 'Actualités — MRD Djibouti',
  description:
    'Toutes les actualités, communiqués et vidéos du Mouvement pour le Renouveau Démocratique et le Développement.',
}

export default function ActualitesPage() {
  return (
    <>
      <section className="bg-navy py-16 px-4 text-white">
        <div className="container mx-auto max-w-4xl">
          <span className="text-sm font-medium uppercase tracking-widest text-white/60">
            Informations
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Actualités
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
            Suivez toute l&apos;actualité du MRD : communiqués officiels, événements,
            prises de position et activités du mouvement en Djibouti et dans la diaspora.
          </p>
        </div>
      </section>

      <ListeActualites />
    </>
  )
}
