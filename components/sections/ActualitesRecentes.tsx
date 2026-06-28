import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

export type Article = {
  slug: string
  titre: string
  extrait: string
  date: string
  type: 'actualite' | 'communique'
}

// Données statiques provisoires — remplacées par Sanity en F20
const articles: Article[] = [
  {
    slug: 'naissance-comite-suisse',
    titre: 'Naissance du comité MRD en Suisse',
    extrait:
      'Les membres du MRD se sont réunis à Zurich pour établir leur comité suisse, renforçant ainsi la présence internationale du mouvement.',
    date: '24 novembre 2018',
    type: 'actualite',
  },
  {
    slug: 'levee-sanctions-erythree',
    titre: "Déclaration sur la levée des sanctions contre l'Érythrée",
    extrait:
      "Le MRD salue la décision du Conseil de sécurité de l'ONU du 14 novembre 2018 levant les sanctions contre l'Érythrée.",
    date: '16 novembre 2018',
    type: 'communique',
  },
  {
    slug: 'tournee-cheikh-moussa',
    titre: 'Tournée de terrain MRD — Cheikh Moussa',
    extrait:
      'Troisième étape de la tournée nationale du MRD dans la fédération Cheikh Moussa, au cœur de la capitale.',
    date: '30 novembre 2018',
    type: 'actualite',
  },
]

const typeLabels: Record<Article['type'], string> = {
  actualite: 'Actualité',
  communique: 'Communiqué',
}

export default function ActualitesRecentes() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">

        <div className="flex flex-col gap-2 mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="text-sm font-medium uppercase tracking-widest text-primary">
              Actualités
            </span>
            <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight">
              Dernières nouvelles
            </h2>
          </div>
          <Button asChild variant="ghost" className="self-start sm:self-auto text-primary hover:text-primary">
            <Link href="/actualites">
              Voir toutes les actualités
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {articles.map(({ slug, titre, extrait, date, type }) => (
            <Card key={slug} className="flex flex-col border-border/50 transition-shadow hover:shadow-md">
              <CardHeader className="gap-3">
                <div className="flex items-center justify-between">
                  <Badge variant={type === 'communique' ? 'secondary' : 'default'}>
                    {typeLabels[type]}
                  </Badge>
                  <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {date}
                  </span>
                </div>
                <h3 className="font-heading font-semibold leading-snug">{titre}</h3>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">{extrait}</p>
              </CardContent>
              <CardFooter>
                <Link
                  href={`/actualites/${slug}`}
                  className="text-sm font-medium text-primary hover:underline flex items-center gap-1"
                >
                  Lire la suite
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
