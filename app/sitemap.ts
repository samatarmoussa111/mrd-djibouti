import type { MetadataRoute } from 'next'

const BASE_URL = 'https://www.mrd-djibouti.com'

const dirigeantsSlugs = [
  'daher-ahmed-farah',
  'mohamed-ahmed-kassim',
  'souleiman-farah-lodon',
  'said-ahmed-mohamed',
  'souleiman-hassan-fadal',
  'djama-houssein-robleh',
  'ali-salem-omar',
]

const articlesSlugs = [
  'arrestations-membres-sympathisants',
  'naissance-comite-suisse',
  'nos-idees-sont-vos-idees',
  'tournee-cheikh-moussa',
  'levee-sanctions-erythree',
  'message-nation-aout-2018',
  'creation-comite-pays-bas',
  'meeting-democratie-2019',
  'remaniement-comite-belgique',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    { url: BASE_URL, priority: 1.0, changeFrequency: 'weekly' as const },
    { url: `${BASE_URL}/le-parti`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/notre-programme`, priority: 0.9, changeFrequency: 'monthly' as const },
    { url: `${BASE_URL}/actualites`, priority: 0.8, changeFrequency: 'daily' as const },
    { url: `${BASE_URL}/contact`, priority: 0.6, changeFrequency: 'yearly' as const },
  ]

  const dirigeantsPages = dirigeantsSlugs.map((slug) => ({
    url: `${BASE_URL}/le-parti/${slug}`,
    priority: 0.7,
    changeFrequency: 'monthly' as const,
  }))

  const articlesPages = articlesSlugs.map((slug) => ({
    url: `${BASE_URL}/actualites/${slug}`,
    priority: 0.6,
    changeFrequency: 'yearly' as const,
  }))

  return [...staticPages, ...dirigeantsPages, ...articlesPages]
}
