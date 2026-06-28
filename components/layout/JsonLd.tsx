export function OrganizationJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'PoliticalParty',
    name: 'Mouvement pour le Renouveau Démocratique et le Développement',
    alternateName: 'MRD Djibouti',
    url: 'https://www.mrd-djibouti.com',
    logo: 'https://www.mrd-djibouti.com/mrd-djibouti-logo.png',
    foundingDate: '1992-09-12',
    description:
      "Premier parti d'opposition djiboutien, fondé en 1992. Le MRD porte un projet démocratique alternatif pour un Djibouti libre, juste et prospère.",
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Cité Poudrière, Avenue Nasser',
      addressLocality: 'Djibouti',
      addressCountry: 'DJ',
    },
    sameAs: [
      'https://twitter.com/djiboutimrd',
      'https://facebook.com/mrd.djibouti',
      'https://youtube.com/@mrd-djibouti',
    ],
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function PersonJsonLd({
  nom,
  role,
  url,
}: {
  nom: string
  role: string
  url: string
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: nom,
    jobTitle: role,
    url,
    memberOf: {
      '@type': 'PoliticalParty',
      name: 'MRD Djibouti',
      url: 'https://www.mrd-djibouti.com',
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}

export function NewsArticleJsonLd({
  titre,
  date,
  url,
  description,
}: {
  titre: string
  date: string
  url: string
  description: string
}) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: titre,
    datePublished: date,
    url,
    description,
    publisher: {
      '@type': 'PoliticalParty',
      name: 'MRD Djibouti',
      logo: {
        '@type': 'ImageObject',
        url: 'https://www.mrd-djibouti.com/mrd-djibouti-logo.png',
      },
    },
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  )
}
