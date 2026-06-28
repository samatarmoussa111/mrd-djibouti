import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'

export type Dirigeant = {
  slug: string
  nom: string
  role: string
  photo?: string
}

// Données provisoires — remplacées par Sanity en F20
const dirigeants: Dirigeant[] = [
  { slug: 'daher-ahmed-farah', nom: 'Daher Ahmed Farah', role: 'Président' },
  { slug: 'mohamed-ahmed-kassim', nom: 'Mohamed Ahmed Kassim', role: '1er Vice-Président' },
  { slug: 'souleiman-farah-lodon', nom: 'Souleiman Farah Lodon', role: '2e Vice-Président' },
  { slug: 'said-ahmed-mohamed', nom: 'Saïd Ahmed Mohamed', role: '3e Vice-Président' },
  { slug: 'souleiman-hassan-fadal', nom: 'Souleiman Hassan Fadal', role: 'Secrétaire Général' },
  { slug: 'djama-houssein-robleh', nom: 'Djama Houssein Robleh', role: 'Secrétaire Général Adjoint' },
  { slug: 'ali-salem-omar', nom: 'Ali Salem Omar', role: 'Dir. Cabinet Présidentiel' },
]

function getInitials(nom: string) {
  return nom
    .split(' ')
    .slice(0, 2)
    .map((n) => n[0])
    .join('')
    .toUpperCase()
}

export default function Dirigeants() {
  return (
    <section id="dirigeants" className="bg-muted/40 py-20 px-4 scroll-mt-16">
      <div className="container mx-auto max-w-6xl">

        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Direction
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Les dirigeants
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Les hommes et femmes qui portent le projet du MRD et mènent le combat
            pour la démocratie à Djibouti.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {dirigeants.map(({ slug, nom, role, photo }) => (
            <Link key={slug} href={`/le-parti/${slug}`}>
              <Card className="group cursor-pointer border-border/50 transition-all hover:border-primary/40 hover:shadow-md">
                <CardContent className="flex flex-col items-center gap-4 pt-6 pb-5 text-center">
                  <Avatar className="h-20 w-20 border-2 border-border group-hover:border-primary/40 transition-colors">
                    {photo && <AvatarImage src={photo} alt={nom} />}
                    <AvatarFallback className="bg-primary/10 text-primary font-heading font-semibold text-lg">
                      {getInitials(nom)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col gap-1.5">
                    <p className="font-heading font-semibold leading-snug">{nom}</p>
                    <Badge variant="secondary" className="mx-auto text-xs">
                      {role}
                    </Badge>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    Voir le profil <ArrowRight className="h-3 w-3" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

      </div>
    </section>
  )
}
