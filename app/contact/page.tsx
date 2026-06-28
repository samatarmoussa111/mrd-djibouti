import type { Metadata } from 'next'
import { MapPin, Mail } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import FormulaireContact from '@/components/sections/FormulaireContact'

export const metadata: Metadata = {
  title: 'Contact — MRD Djibouti',
  description:
    'Contactez le Mouvement pour le Renouveau Démocratique et le Développement. Posez vos questions ou rejoignez le mouvement.',
}

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy py-16 px-4 text-white">
        <div className="container mx-auto max-w-4xl">
          <span className="text-sm font-medium uppercase tracking-widest text-white/60">
            Nous écrire
          </span>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight sm:text-5xl">
            Contact
          </h1>
          <p className="mt-4 max-w-2xl text-white/70 leading-relaxed">
            Une question, une suggestion ou vous souhaitez rejoindre le mouvement ?
            Contactez-nous, nous vous répondrons dans les meilleurs délais.
          </p>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto max-w-5xl">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">

            {/* Infos de contact */}
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="font-heading text-xl font-semibold mb-4">Coordonnées</h2>
                <ul className="flex flex-col gap-4">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground">Siège national</p>
                      <p>Cité Poudrière, Avenue Nasser</p>
                      <p>Djibouti-ville, Djibouti</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div className="text-sm text-muted-foreground">
                      <p className="font-medium text-foreground">Email</p>
                      <a
                        href="mailto:contact@mrd-djibouti.com"
                        className="hover:text-primary transition-colors"
                      >
                        contact@mrd-djibouti.com
                      </a>
                    </div>
                  </li>
                </ul>
              </div>

              <Separator />

              <div>
                <h2 className="font-heading text-xl font-semibold mb-4">Réseaux sociaux</h2>
                <ul className="flex flex-col gap-2 text-sm text-muted-foreground">
                  <li>
                    <a
                      href="https://twitter.com/djiboutimrd"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Twitter / X — @djiboutimrd
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://facebook.com/mrd.djibouti"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      Facebook — MRD Djibouti
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://youtube.com/@mrd-djibouti"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary transition-colors"
                    >
                      YouTube — @mrd-djibouti
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Formulaire */}
            <div className="lg:col-span-2">
              <h2 className="font-heading text-xl font-semibold mb-6">
                Envoyez-nous un message
              </h2>
              <FormulaireContact />
            </div>

          </div>
        </div>
      </section>
    </>
  )
}
