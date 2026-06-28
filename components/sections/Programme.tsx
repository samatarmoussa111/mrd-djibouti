import { Users, Briefcase, Zap, Leaf, Shield, Globe, Heart } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

const socles = [
  {
    id: 'social',
    icon: Heart,
    titre: 'Socle Social',
    sousTitre: 'Les fondations humaines',
    badge: 'Social I & II',
    themes: [
      {
        titre: 'Culture',
        description:
          "Préserver et valoriser le patrimoine culturel djiboutien à travers des musées, centres de formation et festivals. Intégrer les savoirs traditionnels dans le système éducatif national.",
      },
      {
        titre: 'Éducation',
        description:
          "Garantir un accès universel à une éducation publique de qualité. Réformer les curricula, former les enseignants et moderniser les infrastructures scolaires.",
      },
      {
        titre: 'Enseignement supérieur et Recherche',
        description:
          "Développer l'université de Djibouti, créer des partenariats internationaux et financer la recherche scientifique au service du développement national.",
      },
      {
        titre: 'Santé',
        description:
          "Construire un système de santé publique accessible à tous, former le personnel médical et garantir la disponibilité des médicaments essentiels.",
      },
      {
        titre: 'Jeunesse',
        description:
          "Investir dans la jeunesse par des programmes d'insertion professionnelle, de sport, de culture et d'engagement civique.",
      },
      {
        titre: 'Femme',
        description:
          "Garantir l'égalité des droits, lutter contre les violences faites aux femmes et promouvoir leur accès aux responsabilités politiques et économiques.",
      },
      {
        titre: 'Personnes handicapées',
        description:
          "Assurer l'inclusion sociale et professionnelle des personnes en situation de handicap et adapter les infrastructures publiques à leurs besoins.",
      },
      {
        titre: 'Personnes âgées',
        description:
          "Créer un système de retraite décent, développer des structures d'accueil et valoriser le rôle des aînés dans la société.",
      },
      {
        titre: 'Lutte contre la vie chère',
        description:
          "Réguler les prix des produits de première nécessité, briser les monopoles et renforcer le pouvoir d'achat des ménages.",
      },
      {
        titre: 'Sécurité alimentaire',
        description:
          "Développer la production alimentaire locale, diversifier les importations et créer des réserves stratégiques pour prévenir les crises.",
      },
      {
        titre: 'Protection sociale',
        description:
          "Mettre en place un système de protection sociale universel couvrant le chômage, la maladie et la vieillesse.",
      },
      {
        titre: 'Logement',
        description:
          "Construire des logements sociaux abordables, lutter contre l'habitat précaire et réguler le marché immobilier.",
      },
      {
        titre: 'Emploi et Formation professionnelle',
        description:
          "Créer des centres de formation qualifiante, faciliter l'accès au premier emploi et développer l'apprentissage.",
      },
      {
        titre: 'Sport',
        description:
          "Développer les infrastructures sportives, soutenir les fédérations et promouvoir la pratique sportive dès le plus jeune âge.",
      },
    ],
  },
  {
    id: 'economie',
    icon: Briefcase,
    titre: 'Socle Économique',
    sousTitre: 'Une économie au service de tous',
    badge: 'Économie',
    themes: [
      {
        titre: 'Politique économique générale',
        description:
          "Mettre en place un cadre macroéconomique stable, diversifier l'économie et réduire la dépendance aux rentes portuaires.",
      },
      {
        titre: 'Entrepreneuriat',
        description:
          "Faciliter la création d'entreprises, simplifier les démarches administratives et soutenir les jeunes entrepreneurs et les femmes d'affaires.",
      },
      {
        titre: 'Développement des PME',
        description:
          "Créer un tissu de petites et moyennes entreprises locales, faciliter leur accès au crédit et aux marchés publics.",
      },
      {
        titre: 'Investissements étrangers',
        description:
          "Rendre Djibouti attractif pour les investisseurs internationaux tout en protégeant les intérêts nationaux et en exigeant des contreparties locales.",
      },
      {
        titre: 'Commerce extérieur et Tourisme',
        description:
          "Développer le tourisme éco-responsable, promouvoir les exportations djiboutiennes et diversifier les partenaires commerciaux.",
      },
    ],
  },
  {
    id: 'infrastructure',
    icon: Zap,
    titre: 'Infrastructures, Énergie et Eau',
    sousTitre: 'Les piliers du développement',
    badge: 'Infrastructures',
    themes: [
      {
        titre: 'Transports',
        description:
          "Moderniser le réseau routier, développer les transports en commun urbains et connecter les régions de l'intérieur au reste du pays.",
      },
      {
        titre: 'Technologies de l\'information',
        description:
          "Étendre l'accès à internet haut débit sur l'ensemble du territoire, numériser les services publics et développer l'économie numérique.",
      },
      {
        titre: 'Énergie',
        description:
          "Développer les énergies renouvelables (solaire, géothermie, éolien) pour garantir une énergie abordable et réduire la dépendance aux imports.",
      },
      {
        titre: 'Eau',
        description:
          "Garantir l'accès à l'eau potable pour tous, développer les infrastructures hydrauliques et mettre en place une gestion durable des ressources en eau.",
      },
    ],
  },
  {
    id: 'environnement',
    icon: Leaf,
    titre: 'Environnement et Développement Rural',
    sousTitre: 'Préserver pour demain',
    badge: 'Environnement',
    themes: [
      {
        titre: 'Gestion des risques et catastrophes',
        description:
          "Mettre en place des systèmes d'alerte précoce, former les populations aux risques naturels et renforcer les capacités de réponse aux catastrophes.",
      },
      {
        titre: 'Développement rural',
        description:
          "Soutenir l'agriculture, l'élevage et la pêche, améliorer les conditions de vie dans les zones rurales et lutter contre l'exode rural.",
      },
    ],
  },
  {
    id: 'defense',
    icon: Shield,
    titre: 'Défense et Sécurité',
    sousTitre: "Protéger les citoyens",
    badge: 'Défense',
    themes: [
      {
        titre: 'Défense et Sécurité nationale',
        description:
          "Restaurer la crédibilité et le professionnalisme des forces de sécurité, garantir leur neutralité politique et les impliquer dans le développement national à travers des projets d'infrastructure et d'éducation.",
      },
    ],
  },
  {
    id: 'relations',
    icon: Globe,
    titre: 'Relations Extérieures',
    sousTitre: "Djibouti dans le monde",
    badge: 'Diplomatie',
    themes: [
      {
        titre: 'Politique étrangère',
        description:
          "Exploiter la position géostratégique de Djibouti pour en faire un hub diplomatique et économique régional, renforcer l'intégration africaine et promouvoir la culture djiboutienne à l'international.",
      },
    ],
  },
]

export default function Programme() {
  return (
    <div>
      {/* Navigation par ancres */}
      <nav className="sticky top-16 z-40 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto max-w-6xl overflow-x-auto px-4">
          <ul className="flex gap-1 py-2">
            {socles.map(({ id, titre }) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className="inline-block rounded-md px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {titre.replace('Socle ', '')}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {socles.map(({ id, icon: Icon, titre, sousTitre, badge, themes }, socleIndex) => (
        <section
          key={id}
          id={id}
          className={`py-20 px-4 scroll-mt-28 ${socleIndex % 2 === 1 ? 'bg-muted/40' : ''}`}
        >
          <div className="container mx-auto max-w-6xl">

            <div className="mb-12 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <Badge variant="secondary" className="mb-2">{badge}</Badge>
                  <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                    {titre}
                  </h2>
                  <p className="mt-1 text-muted-foreground">{sousTitre}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              {themes.map(({ titre: themeTitre, description }, themeIndex) => (
                <div key={themeTitre}>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-4 sm:gap-6">
                    <h3 className="font-heading font-semibold text-foreground sm:text-right sm:pt-0.5">
                      {themeTitre}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed sm:col-span-3">
                      {description}
                    </p>
                  </div>
                  {themeIndex < themes.length - 1 && (
                    <Separator className="mt-6" />
                  )}
                </div>
              ))}
            </div>

          </div>
        </section>
      ))}
    </div>
  )
}
