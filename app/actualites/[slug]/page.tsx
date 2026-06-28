import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, Calendar } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { NewsArticleJsonLd } from '@/components/layout/JsonLd'

// Données provisoires — remplacées par Sanity en F20
const articles = [
  {
    slug: 'arrestations-membres-sympathisants',
    titre: 'Arrestations de membres et sympathisants du MRD',
    date: '23 mars 2017',
    type: 'communique' as const,
    contenu: `Neuf des 19 membres et sympathisants du MRD arrêtés depuis le 13 mars 2017 ont été présentés au parquet le 23 mars 2017. Quatre d'entre eux ont été emprisonnés à l'issue de cette audition.

Le MRD condamne fermement ces arrestations arbitraires qui visent à intimider les militants et à museler toute opposition politique légitime. Ces actes constituent une violation flagrante des droits fondamentaux garantis par la Constitution djiboutienne et les conventions internationales ratifiées par Djibouti.

Le MRD appelle la communauté internationale à exercer une pression sur le régime djiboutien afin que les droits des détenus soient respectés et que les militants arrêtés soient libérés sans condition.`,
  },
  {
    slug: 'naissance-comite-suisse',
    titre: 'Naissance du comité MRD en Suisse',
    date: '24 novembre 2018',
    type: 'actualite' as const,
    contenu: `Les membres djiboutiens résidant en Suisse se sont réunis à Zurich le 24 novembre 2018 pour officialiser la création du comité MRD de Suisse.

Cette nouvelle structure s'inscrit dans la continuité de l'expansion internationale du MRD, qui compte désormais des représentations dans sept pays d'Europe et d'Amérique du Nord. La réunion constitutive a permis d'élire le bureau du comité et de définir les priorités d'action pour la communauté djiboutienne en Suisse.

Le MRD remercie tous les membres qui ont contribué à l'organisation de cet événement fondateur et se réjouit de compter une nouvelle structure dynamique dans son réseau international.`,
  },
  {
    slug: 'nos-idees-sont-vos-idees',
    titre: 'Nos idées sont vos idées',
    date: '23 février 2016',
    type: 'actualite' as const,
    contenu: `Situé en Cité Poudrière Avenue Nasser, le MRD concentre ses efforts sur la diffusion de son programme politique auprès de l'ensemble des citoyens djiboutiens.

Convaincu que le changement ne peut venir que d'une population informée et mobilisée, le mouvement multiplie les initiatives pour faire connaître ses propositions et impliquer les citoyens dans la construction d'un Djibouti meilleur.

Nos idées appartiennent à tous les Djiboutiens qui aspirent à la liberté, à la justice et au développement. Rejoignez-nous dans ce combat pour l'avenir de notre pays.`,
  },
  {
    slug: 'tournee-cheikh-moussa',
    titre: 'Tournée MRD — Cheikh Moussa',
    date: '30 novembre 2018',
    type: 'actualite' as const,
    contenu: `La troisième étape de la tournée nationale du MRD s'est tenue dans la fédération Cheikh Moussa, au cœur de la capitale djiboutienne. Cette rencontre a rassemblé de nombreux militants et sympathisants venus échanger avec les représentants du parti.

Les échanges ont porté sur la situation politique nationale, les défis économiques auxquels fait face la population et les propositions du MRD pour y répondre. La tournée se poursuivra dans d'autres fédérations au cours des prochaines semaines.

Le MRD remercie les habitants de Cheikh Moussa pour leur accueil chaleureux et leur engagement en faveur du changement démocratique.`,
  },
  {
    slug: 'levee-sanctions-erythree',
    titre: "Déclaration sur la levée des sanctions contre l'Érythrée",
    date: '16 novembre 2018',
    type: 'communique' as const,
    contenu: `Le MRD salue la décision du Conseil de sécurité des Nations Unies du 14 novembre 2018 levant les sanctions contre l'Érythrée. Cette décision ouvre la voie à une normalisation des relations dans la région et représente une opportunité historique pour la paix et la coopération dans la Corne de l'Afrique.

Le MRD appelle le gouvernement djiboutien à saisir cette opportunité pour normaliser les relations avec l'Érythrée, mettre fin aux tensions frontalières et engager un dialogue constructif en vue d'une coopération régionale mutuellement bénéfique.

La paix et la stabilité régionale sont des conditions indispensables au développement économique et au bien-être des populations de la Corne de l'Afrique. Le MRD s'engage à œuvrer pour ce projet de paix.`,
  },
  {
    slug: 'message-nation-aout-2018',
    titre: 'Message à la nation — Août 2018',
    date: '12 août 2018',
    type: 'communique' as const,
    contenu: `À l'occasion des fêtes nationales, le Président du MRD adresse un message au peuple djiboutien. Il rappelle l'attachement du mouvement aux valeurs de liberté, de justice et de solidarité nationale qui ont guidé les fondateurs du parti depuis 1992.

Dans ce contexte politique difficile, le MRD appelle à la mobilisation de toutes les forces vives de la nation pour construire un Djibouti démocratique, prospère et équitable. Le combat pour la démocratie est un combat de longue haleine, mais le MRD est déterminé à le poursuivre jusqu'à la victoire.`,
  },
  {
    slug: 'creation-comite-pays-bas',
    titre: 'Création du comité MRD aux Pays-Bas',
    date: '5 mai 2018',
    type: 'actualite' as const,
    contenu: `La communauté djiboutienne des Pays-Bas a officiellement constitué son comité MRD lors d'une réunion tenue à Amsterdam. Cette nouvelle structure permettra de mieux organiser les militants djiboutiens aux Pays-Bas et de renforcer leur participation aux activités du mouvement.

Ayanleh Hassan Obsieh a été désigné responsable du comité. Il sera entouré d'une équipe engagée et déterminée à faire rayonner les idéaux du MRD au sein de la diaspora djiboutienne aux Pays-Bas.`,
  },
  {
    slug: 'meeting-democratie-2019',
    titre: 'Meeting de mobilisation pour la démocratie',
    date: '26 avril 2019',
    type: 'actualite' as const,
    contenu: `Le MRD a organisé un grand meeting de mobilisation pour la démocratie rassemblant militants, sympathisants et citoyens attachés aux valeurs démocratiques. Cet événement a été l'occasion d'affirmer la détermination du mouvement à poursuivre son combat pour l'avènement d'un État de droit à Djibouti.

Le Président du MRD a prononcé un discours appelant à l'unité des forces démocratiques et à la mobilisation de toutes les couches de la société djiboutienne pour construire ensemble un avenir meilleur.`,
  },
  {
    slug: 'remaniement-comite-belgique',
    titre: 'Remaniement du comité MRD en Belgique',
    date: '10 janvier 2020',
    type: 'actualite' as const,
    contenu: `Le comité MRD de Belgique, première représentation internationale du mouvement fondée en 2002, a procédé à un remaniement de sa direction. Ce renouvellement vise à renforcer les capacités d'action du comité et à mieux répondre aux besoins de la communauté djiboutienne en Belgique.

Le MRD remercie les membres sortants pour leur engagement et leur travail et souhaite plein succès à la nouvelle équipe dans ses missions.`,
  },
]

const typeLabels: Record<'actualite' | 'communique' | 'video', string> = {
  actualite: 'Actualité',
  communique: 'Communiqué',
  video: 'Vidéo',
}

export async function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)
  if (!article) return {}
  return {
    title: `${article.titre} — MRD Djibouti`,
    description: article.contenu.split('\n\n')[0].slice(0, 160),
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)

  if (!article) notFound()

  return (
    <div className="py-12 px-4">
      <NewsArticleJsonLd
        titre={article.titre}
        date={article.date}
        url={`https://www.mrd-djibouti.com/actualites/${slug}`}
        description={article.contenu.split('\n\n')[0].slice(0, 160)}
      />
      <div className="container mx-auto max-w-3xl">

        <Link
          href="/actualites"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux actualités
        </Link>

        <div className="flex flex-wrap items-center gap-3 mb-4">
          <Badge variant={article.type === 'communique' ? 'secondary' : 'default'}>
            {typeLabels[article.type]}
          </Badge>
          <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Calendar className="h-3.5 w-3.5" />
            {article.date}
          </span>
        </div>

        <h1 className="font-heading text-3xl font-bold tracking-tight sm:text-4xl mb-6">
          {article.titre}
        </h1>

        <Separator className="mb-8" />

        <div className="flex flex-col gap-4">
          {article.contenu.split('\n\n').map((para, i) => (
            <p key={i} className="text-muted-foreground leading-relaxed">
              {para}
            </p>
          ))}
        </div>

      </div>
    </div>
  )
}
