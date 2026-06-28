import { BookOpen, Shield, Users, TrendingUp, Star } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'

const dimensions = [
  {
    icon: BookOpen,
    titre: 'État Éducateur',
    description:
      "Construire le capital humain de la nation, transformer les mentalités et garantir l'accès à une éducation de qualité pour tous.",
  },
  {
    icon: Shield,
    titre: 'État Protecteur',
    description:
      'Garantir les libertés fondamentales, les droits humains et la sécurité de chaque citoyen sans discrimination.',
  },
  {
    icon: Users,
    titre: 'État Responsabilisateur',
    description:
      'Décentraliser le pouvoir, engager les citoyens et renforcer leur capacité à participer activement à la vie publique.',
  },
  {
    icon: TrendingUp,
    titre: 'État Développeur',
    description:
      "Créer les conditions d'une croissance économique inclusive, générer des emplois et améliorer le niveau de vie.",
  },
  {
    icon: Star,
    titre: 'État Crédible',
    description:
      "Gouverner avec transparence, intégrité et efficacité — rompre avec la corruption et restaurer la confiance dans l'État.",
  },
]

export default function Vision() {
  return (
    <section className="bg-muted/40 py-20 px-4">
      <div className="container mx-auto max-w-6xl">

        <div className="mx-auto max-w-2xl text-center mb-14">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Notre vision
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Les 5 dimensions de l&apos;État que nous voulons bâtir
          </h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Le MRD propose une alternative politique fondée sur une conception
            renouvelée du rôle de l&apos;État au service du peuple djiboutien.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {dimensions.map(({ icon: Icon, titre, description }, index) => (
            <Card
              key={titre}
              className={`border-border/50 transition-shadow hover:shadow-md ${
                index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <CardHeader className="gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <CardTitle className="font-heading text-lg">{titre}</CardTitle>
                <CardDescription className="leading-relaxed">
                  {description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
