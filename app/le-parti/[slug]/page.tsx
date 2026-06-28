import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { PersonJsonLd } from '@/components/layout/JsonLd'

// Données provisoires — remplacées par Sanity en F20
const dirigeants = [
  {
    slug: 'daher-ahmed-farah',
    nom: 'Daher Ahmed Farah',
    role: 'Président',
    naissance: '1er janvier 1962, Dikhil',
    biographie: `Daher Ahmed Farah, dit DAF, est né le 1er janvier 1962 à Dikhil. Homme du peuple ancré dans les réalités de son pays, il a consacré sa vie au combat pour la démocratie et la justice sociale à Djibouti.

Engagé très tôt dans la vie politique, il rejoint le Parti du Renouveau Démocratique dès sa fondation en 1992 et gravit progressivement les échelons du mouvement grâce à son dévouement et sa rigueur intellectuelle.

Après la dissolution arbitraire du parti et la reconstitution du MRD en 2002, il prend la tête du mouvement et en devient le président. Sous sa direction, le MRD s'est imposé comme la principale force d'opposition démocratique à Djibouti, organisant la résistance depuis l'exil tout en maintenant des liens étroits avec la population djiboutienne.

Il est notamment à l'origine de la saisine du Comité des Droits de l'Homme des Nations Unies, qui a reconnu en 2020 le caractère arbitraire de la dissolution du MRD — une victoire historique pour la démocratie djiboutienne.`,
    engagement: "Plus de 30 ans au service de la démocratie djiboutienne.",
  },
  {
    slug: 'mohamed-ahmed-kassim',
    nom: 'Mohamed Ahmed Kassim',
    role: '1er Vice-Président',
    naissance: 'Djibouti',
    biographie: `Mohamed Ahmed Kassim est le Premier Vice-Président du MRD. Militant de longue date, il a rejoint le mouvement dans les années 1990 et a joué un rôle essentiel dans la reconstruction du parti après les dissolutions successives.

Son engagement au sein du MRD se distingue par un travail de terrain constant auprès des populations, ainsi qu'une implication forte dans les structures organisationnelles du parti. En tant que Premier Vice-Président, il assiste le Président dans la direction stratégique du mouvement et coordonne les activités des différentes instances.`,
    engagement: "Acteur central de la reconstruction du MRD.",
  },
  {
    slug: 'souleiman-farah-lodon',
    nom: 'Souleiman Farah Lodon',
    role: '2e Vice-Président',
    naissance: 'Djibouti',
    biographie: `Souleiman Farah Lodon occupe le poste de Deuxième Vice-Président du MRD. Militant engagé depuis les premières heures du mouvement démocratique djiboutien, il contribue à la direction collégiale du parti et à la coordination de ses activités au niveau national et dans la diaspora.`,
    engagement: "Engagé pour la démocratie depuis les origines du mouvement.",
  },
  {
    slug: 'said-ahmed-mohamed',
    nom: 'Saïd Ahmed Mohamed',
    role: '3e Vice-Président',
    naissance: 'Djibouti',
    biographie: `Saïd Ahmed Mohamed est le Troisième Vice-Président du MRD. Il contribue à la direction du parti et représente le mouvement dans de nombreux forums politiques et citoyens. Son engagement se traduit par une présence active sur le terrain et une contribution aux travaux programmatiques du parti.`,
    engagement: "Voix du MRD dans les forums démocratiques.",
  },
  {
    slug: 'souleiman-hassan-fadal',
    nom: 'Souleiman Hassan Fadal',
    role: 'Secrétaire Général',
    naissance: 'Djibouti',
    biographie: `Souleiman Hassan Fadal est le Secrétaire Général du MRD. À ce titre, il est le garant du bon fonctionnement des instances du parti, de la circulation de l'information et de la mise en œuvre des décisions prises par le Bureau National. Il joue un rôle clé dans la coordination interne du mouvement.`,
    engagement: "Pilier organisationnel du MRD.",
  },
  {
    slug: 'djama-houssein-robleh',
    nom: 'Djama Houssein Robleh',
    role: 'Secrétaire Général Adjoint',
    naissance: 'Djibouti',
    biographie: `Djama Houssein Robleh assume les fonctions de Secrétaire Général Adjoint du MRD. Il assiste le Secrétaire Général dans la gestion quotidienne du parti et prend en charge des dossiers spécifiques relevant de l'organisation interne et des relations entre les structures du mouvement.`,
    engagement: "Garant du fonctionnement quotidien du mouvement.",
  },
  {
    slug: 'ali-salem-omar',
    nom: 'Ali Salem Omar',
    role: 'Dir. Cabinet Présidentiel',
    naissance: 'Djibouti',
    biographie: `Ali Salem Omar est le Directeur du Cabinet Présidentiel du MRD. Il coordonne les activités du cabinet du Président, gère l'agenda politique et institutionnel du mouvement et assure le lien entre la présidence et les différentes structures du parti.`,
    engagement: "Coordinateur stratégique de la présidence du MRD.",
  },
]

function getInitials(nom: string) {
  return nom.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()
}

export async function generateStaticParams() {
  return dirigeants.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const dirigeant = dirigeants.find((d) => d.slug === slug)
  if (!dirigeant) return {}
  return {
    title: `${dirigeant.nom} — MRD Djibouti`,
    description: `${dirigeant.role} du MRD Djibouti. ${dirigeant.engagement}`,
  }
}

export default async function ProfilDirigeantPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const dirigeant = dirigeants.find((d) => d.slug === slug)

  if (!dirigeant) notFound()

  return (
    <div className="py-12 px-4">
      <PersonJsonLd
        nom={dirigeant.nom}
        role={dirigeant.role}
        url={`https://www.mrd-djibouti.com/le-parti/${slug}`}
      />
      <div className="container mx-auto max-w-3xl">

        <Link
          href="/le-parti#dirigeants"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux dirigeants
        </Link>

        <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:text-left">
          <Avatar className="h-24 w-24 shrink-0 border-2 border-border">
            <AvatarFallback className="bg-primary/10 text-primary font-heading font-bold text-2xl">
              {getInitials(dirigeant.nom)}
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col gap-2">
            <Badge variant="secondary" className="self-center sm:self-start">
              {dirigeant.role}
            </Badge>
            <h1 className="font-heading text-3xl font-bold tracking-tight">
              {dirigeant.nom}
            </h1>
            {dirigeant.naissance && (
              <p className="text-sm text-muted-foreground">
                Né(e) à {dirigeant.naissance}
              </p>
            )}
          </div>
        </div>

        <Separator className="my-8" />

        <div className="prose prose-neutral max-w-none">
          {dirigeant.biographie.split('\n\n').map((para, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed mb-4 last:mb-0">
              {para}
            </p>
          ))}
        </div>

        {dirigeant.engagement && (
          <blockquote className="mt-8 border-l-4 border-primary pl-4 text-primary font-heading font-semibold italic">
            {dirigeant.engagement}
          </blockquote>
        )}

      </div>
    </div>
  )
}
