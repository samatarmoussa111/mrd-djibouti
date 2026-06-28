import type { Metadata } from 'next'
import Programme from '@/components/sections/Programme'

export const metadata: Metadata = {
  title: 'Notre Programme — MRD Djibouti',
  description:
    "Découvrez le programme politique complet du MRD : socles social, économique, infrastructures, environnement, défense et relations extérieures.",
}

export default function NotreProgrammePage() {
  return (
    <>
      <section className="bg-navy py-16 px-4 text-white">
        <div className="container mx-auto max-w-4xl">
          <span className="text-sm font-medium uppercase tracking-widest text-white/60">
            Vision politique
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Notre Programme
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
            Un projet politique alternatif et complet pour transformer Djibouti
            en un État éducateur, protecteur, responsabilisateur, développeur et crédible.
          </p>
        </div>
      </section>

      <Programme />
    </>
  )
}
