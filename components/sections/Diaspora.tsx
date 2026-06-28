import { MapPin } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

const representations = [
  { pays: 'Belgique', responsable: 'Abdourahman Houssein Hassan', depuis: '2002' },
  { pays: 'France', responsable: 'Aidarousse Mohamed Guirreh', depuis: '2003' },
  { pays: 'Royaume-Uni', responsable: 'Ahmed Khaireh', depuis: '2004' },
  { pays: 'Suède', responsable: 'Harbi Amir', depuis: '2005' },
  { pays: 'Pays-Bas', responsable: 'Ayanleh Hassan Obsieh', depuis: '2008' },
  { pays: 'Suisse', responsable: 'Abdallah Ibrahim Daoud', depuis: '2018' },
  { pays: 'Amérique du Nord', responsable: 'Ahmed Ibrahim Abdallah', depuis: '2010' },
]

export default function Diaspora() {
  return (
    <section id="diaspora" className="py-20 px-4 scroll-mt-16">
      <div className="container mx-auto max-w-6xl">

        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            MRD Monde
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Une présence internationale
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Le MRD est le premier parti djiboutien à avoir organisé ses membres
            exilés en Occident. Depuis 2002, sept représentations couvrent
            l&apos;Europe et l&apos;Amérique du Nord.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {representations.map(({ pays, responsable, depuis }) => (
            <Card key={pays} className="border-border/50 transition-shadow hover:shadow-md">
              <CardContent className="flex flex-col gap-3 pt-5 pb-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-heading font-semibold">{pays}</span>
                  </div>
                  <Badge variant="outline" className="text-xs text-muted-foreground">
                    depuis {depuis}
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground">{responsable}</p>
              </CardContent>
            </Card>
          ))}
        </div>

      </div>
    </section>
  )
}
