'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'

type TypeArticle = 'tous' | 'actualite' | 'communique' | 'video'

type Article = {
  slug: string
  titre: string
  extrait: string
  date: string
  type: 'actualite' | 'communique' | 'video'
}

// Données provisoires — remplacées par Sanity en F20
const articles: Article[] = [
  {
    slug: 'arrestations-membres-sympathisants',
    titre: 'Arrestations de membres et sympathisants du MRD',
    extrait:
      "Neuf des 19 membres et sympathisants du MRD arrêtés depuis le 13 mars 2017 ont été présentés au parquet le 23 mars 2017, quatre d'entre eux ont été emprisonnés.",
    date: '23 mars 2017',
    type: 'communique',
  },
  {
    slug: 'naissance-comite-suisse',
    titre: 'Naissance du comité MRD en Suisse',
    extrait:
      'Les membres du MRD se sont réunis à Zurich le 24 novembre 2018 pour établir leur comité suisse, renforçant la présence internationale du mouvement.',
    date: '24 novembre 2018',
    type: 'actualite',
  },
  {
    slug: 'nos-idees-sont-vos-idees',
    titre: 'Nos idées sont vos idées',
    extrait:
      "Situé en Cité Poudrière Avenue Nasser, le mouvement concentre ses efforts sur la diffusion de son programme politique auprès des citoyens djiboutiens.",
    date: '23 février 2016',
    type: 'actualite',
  },
  {
    slug: 'tournee-cheikh-moussa',
    titre: 'Tournée MRD — Cheikh Moussa',
    extrait:
      "Troisième étape de la tournée nationale du MRD dans la fédération Cheikh Moussa, au cœur de la capitale djiboutienne.",
    date: '30 novembre 2018',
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
    slug: 'message-nation-aout-2018',
    titre: 'Message à la nation — Août 2018',
    extrait:
      "Le président du MRD adresse un message au peuple djiboutien sur la situation politique nationale et les perspectives démocratiques.",
    date: '12 août 2018',
    type: 'communique',
  },
  {
    slug: 'creation-comite-pays-bas',
    titre: 'Création du comité MRD aux Pays-Bas',
    extrait:
      "La diaspora djiboutienne des Pays-Bas formalise son organisation au sein du MRD, renforçant le réseau international du mouvement.",
    date: '5 mai 2018',
    type: 'actualite',
  },
  {
    slug: 'meeting-democratie-2019',
    titre: 'Meeting de mobilisation pour la démocratie',
    extrait:
      "Grand meeting du MRD pour la mobilisation citoyenne en faveur du rétablissement de la démocratie à Djibouti.",
    date: '26 avril 2019',
    type: 'actualite',
  },
  {
    slug: 'remaniement-comite-belgique',
    titre: 'Remaniement du comité MRD en Belgique',
    extrait:
      "Le comité MRD de Belgique procède à un remaniement de sa direction pour renforcer son action auprès de la diaspora djiboutienne.",
    date: '10 janvier 2020',
    type: 'actualite',
  },
]

const filtres: { label: string; value: TypeArticle }[] = [
  { label: 'Tous', value: 'tous' },
  { label: 'Actualités', value: 'actualite' },
  { label: 'Communiqués', value: 'communique' },
  { label: 'Vidéos', value: 'video' },
]

const typeLabels: Record<Article['type'], string> = {
  actualite: 'Actualité',
  communique: 'Communiqué',
  video: 'Vidéo',
}

const ARTICLES_PAR_PAGE = 6

export default function ListeActualites() {
  const [filtre, setFiltre] = useState<TypeArticle>('tous')
  const [page, setPage] = useState(1)

  const articlesFiltres =
    filtre === 'tous' ? articles : articles.filter((a) => a.type === filtre)

  const totalPages = Math.ceil(articlesFiltres.length / ARTICLES_PAR_PAGE)
  const debut = (page - 1) * ARTICLES_PAR_PAGE
  const articlesDePage = articlesFiltres.slice(debut, debut + ARTICLES_PAR_PAGE)

  const handleFiltre = (value: TypeArticle) => {
    setFiltre(value)
    setPage(1)
  }

  return (
    <div className="py-12 px-4">
      <div className="container mx-auto max-w-6xl">

        {/* Filtres */}
        <div className="mb-8 flex flex-wrap gap-2">
          {filtres.map(({ label, value }) => (
            <Button
              key={value}
              variant={filtre === value ? 'default' : 'outline'}
              size="sm"
              onClick={() => handleFiltre(value)}
              className="rounded-full"
            >
              {label}
              {value !== 'tous' && (
                <span className="ml-1.5 text-xs opacity-70">
                  ({articles.filter((a) => a.type === value).length})
                </span>
              )}
            </Button>
          ))}
        </div>

        {/* Grille */}
        {articlesDePage.length === 0 ? (
          <p className="py-20 text-center text-muted-foreground">
            Aucun contenu dans cette catégorie pour le moment.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articlesDePage.map(({ slug, titre, extrait, date, type }) => (
              <Card
                key={slug}
                className="flex flex-col border-border/50 transition-shadow hover:shadow-md"
              >
                <CardHeader className="gap-3">
                  <div className="flex items-center justify-between">
                    <Badge variant={type === 'communique' ? 'secondary' : type === 'video' ? 'outline' : 'default'}>
                      {typeLabels[type]}
                    </Badge>
                    <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {date}
                    </span>
                  </div>
                  <h2 className="font-heading font-semibold leading-snug">{titre}</h2>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-muted-foreground leading-relaxed">{extrait}</p>
                </CardContent>
                <CardFooter>
                  <Link
                    href={`/actualites/${slug}`}
                    className="flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                  >
                    Lire la suite
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-10 flex items-center justify-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Précédent
            </Button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
              <Button
                key={p}
                variant={page === p ? 'default' : 'outline'}
                size="sm"
                onClick={() => setPage(p)}
                className="w-9"
              >
                {p}
              </Button>
            ))}
            <Button
              variant="outline"
              size="sm"
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Suivant
            </Button>
          </div>
        )}

      </div>
    </div>
  )
}
