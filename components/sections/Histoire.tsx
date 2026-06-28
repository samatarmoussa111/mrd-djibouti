import { Separator } from '@/components/ui/separator'

const evenements = [
  {
    annee: '1992',
    titre: 'Fondation du PRD',
    description:
      "Le 12 septembre 1992, le Parti du Renouveau Démocratique (PRD) est officiellement fondé par Mohamed Djama Elabé, ancien ministre qui démissionne pour diriger l'opposition. Légalisé le 27 septembre, il devient le premier parti d'opposition à Djibouti.",
  },
  {
    annee: '1993',
    titre: 'Premières élections multipartites',
    description:
      "Le PRD participe aux premières élections pluralistes de l'histoire djiboutienne. Des fraudes électorales massives orchestrées par le parti au pouvoir empêchent une alternance démocratique.",
  },
  {
    annee: '1996',
    titre: 'Décès du fondateur',
    description:
      "Mohamed Djama Elabé décède dans des circonstances contestées. Sa disparition fragilise le mouvement mais n'entame pas la détermination de ses membres à poursuivre le combat démocratique.",
  },
  {
    annee: '1997',
    titre: 'Dissolution illégale',
    description:
      'Le régime déclare le PRD illégal, privant des milliers de militants de leur expression politique. Le parti poursuit néanmoins son action depuis la diaspora.',
  },
  {
    annee: '2002',
    titre: 'Renaissance en MRD',
    description:
      "Suite aux réformes de légalisation, le parti se reconstitue sous le nom de Mouvement pour le Renouveau Démocratique et le Développement (MRD). La Belgique sert de base à la première organisation de la diaspora.",
  },
  {
    annee: '2008',
    titre: 'Nouveau décret de dissolution',
    description:
      "Par décret présidentiel, le régime dissout à nouveau le MRD. Le mouvement continue son action depuis l'exil et renforce ses structures internationales.",
  },
  {
    annee: '2013–2016',
    titre: "Coalition pour le salut national",
    description:
      "Le MRD s'inscrit dans l'Union pour le Salut National, large coalition d'opposition qui coordonne la résistance démocratique face au pouvoir en place.",
  },
  {
    annee: '2020',
    titre: "Victoire devant l'ONU",
    description:
      "Le Comité des Droits de l'Homme des Nations Unies reconnaît officiellement le caractère arbitraire de la dissolution du MRD, lui donnant raison sur le plan du droit international.",
  },
  {
    annee: 'Aujourd\'hui',
    titre: 'Bloc pour le salut national',
    description:
      "Le MRD dirige le Bloc pour le salut national et continue de porter un projet politique alternatif pour l'avènement d'un État démocratique, juste et développé.",
  },
]

export default function Histoire() {
  return (
    <section id="histoire" className="py-20 px-4 scroll-mt-16">
      <div className="container mx-auto max-w-4xl">

        <div className="mb-14">
          <span className="text-sm font-medium uppercase tracking-widest text-primary">
            Le Parti
          </span>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-tight sm:text-4xl">
            Un peu d&apos;histoire
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground leading-relaxed">
            Depuis 1992, le MRD incarne la résistance démocratique à Djibouti.
            Trente ans de combat pour la liberté, la justice et le développement.
          </p>
        </div>

        <div className="relative">
          {/* Ligne verticale */}
          <div className="absolute left-[5.5rem] top-0 hidden h-full w-px bg-border md:block" aria-hidden="true" />

          <ol className="flex flex-col gap-0">
            {evenements.map(({ annee, titre, description }, index) => (
              <li key={annee} className="relative flex flex-col gap-4 md:flex-row md:gap-8">

                {/* Année */}
                <div className="flex w-full shrink-0 items-start md:w-24 md:justify-end md:pt-1">
                  <span className="font-heading text-sm font-semibold text-primary">
                    {annee}
                  </span>
                </div>

                {/* Point sur la timeline */}
                <div
                  className="absolute left-[5.25rem] top-1 hidden h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border-2 border-primary bg-background md:flex"
                  aria-hidden="true"
                >
                  <div className="h-2 w-2 rounded-full bg-primary" />
                </div>

                {/* Contenu */}
                <div className={`flex-1 pb-10 ${index === evenements.length - 1 ? 'pb-0' : ''}`}>
                  <h3 className="font-heading font-semibold text-foreground">{titre}</h3>
                  <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                    {description}
                  </p>
                  {index < evenements.length - 1 && (
                    <Separator className="mt-8 md:hidden" />
                  )}
                </div>

              </li>
            ))}
          </ol>
        </div>

      </div>
    </section>
  )
}
