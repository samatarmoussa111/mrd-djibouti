import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const statuts = [
  {
    id: 'elements-constitutifs',
    titre: 'Éléments constitutifs',
    contenu: `Le Mouvement pour le Renouveau Démocratique et le Développement (MRD) est un parti politique djiboutien fondé sur les principes de démocratie, de justice sociale et de développement équitable. Il regroupe l'ensemble des citoyens djiboutiens partageant ces valeurs, sans distinction d'origine, de sexe ou de confession.`,
  },
  {
    id: 'congres',
    titre: 'Les Congrès',
    contenu: `Le Congrès est l'instance souveraine du MRD. Il se réunit en session ordinaire tous les quatre ans et en session extraordinaire sur convocation du Conseil National ou à la demande d'un tiers des membres. Il adopte ou révise les statuts, définit les grandes orientations politiques et élit les membres du Bureau National.`,
  },
  {
    id: 'conseil-national',
    titre: 'Le Conseil National',
    contenu: `Le Conseil National assure la direction du parti entre deux Congrès. Il se réunit au moins deux fois par an et veille à l'application des décisions du Congrès. Il est composé des membres élus lors du Congrès et des représentants des structures régionales et de la diaspora.`,
  },
  {
    id: 'organismes-directeurs',
    titre: 'Les Organismes Directeurs',
    contenu: `Le Bureau National est l'organe exécutif du MRD. Il est présidé par le Président du parti et comprend les vice-présidents, le secrétaire général et les responsables des différentes commissions thématiques. Il se réunit au moins une fois par mois.`,
  },
  {
    id: 'investitures',
    titre: 'Investitures',
    contenu: `L'investiture des candidats aux élections est prononcée par le Bureau National sur proposition des structures territoriales compétentes. Tout candidat doit être membre du MRD depuis au moins un an, s'acquitter de ses cotisations et adhérer au programme politique du parti.`,
  },
  {
    id: 'discipline',
    titre: 'Discipline',
    contenu: `Tout manquement aux valeurs du MRD, toute action contraire aux statuts ou aux décisions des instances dirigeantes peut donner lieu à une procédure disciplinaire. Les sanctions vont de l'avertissement à l'exclusion définitive, en passant par la suspension temporaire.`,
  },
  {
    id: 'financement',
    titre: 'Financement et Gestion Financière',
    contenu: `Le MRD est financé par les cotisations de ses membres, les dons des sympathisants et, le cas échéant, les dotations publiques auxquelles il a droit. La gestion financière est assurée par un trésorier élu, sous le contrôle d'une commission de vérification indépendante.`,
  },
  {
    id: 'site-central',
    titre: 'Site Central du Parti',
    contenu: `Le siège national du MRD est établi à Djibouti-ville, Cité Poudrière, Avenue Nasser. Des sections peuvent être créées dans toutes les régions du pays ainsi qu'à l'étranger, partout où vivent des membres actifs du mouvement.`,
  },
  {
    id: 'dispositions-diverses',
    titre: 'Dispositions Diverses',
    contenu: `Toute modification des présents statuts requiert une majorité des deux tiers du Congrès. En cas de dissolution volontaire, les biens du parti sont dévolus à des associations de promotion de la démocratie et des droits humains désignées par le dernier Congrès.`,
  },
]

export default function Statuts() {
  return (
    <section id="statuts" className="bg-muted/40 py-20 px-4 scroll-mt-16">
      <div className="container mx-auto max-w-4xl">

        <div className="mb-12">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Organisation
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Statuts du parti
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Les règles qui régissent le fonctionnement interne du MRD,
            son organisation et ses instances dirigeantes.
          </p>
        </div>

        <Accordion type="single" collapsible className="flex flex-col gap-2">
          {statuts.map(({ id, titre, contenu }) => (
            <AccordionItem
              key={id}
              value={id}
              className="rounded-lg border border-border/50 bg-background px-4"
            >
              <AccordionTrigger className="font-heading font-semibold hover:no-underline">
                {titre}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {contenu}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

      </div>
    </section>
  )
}
