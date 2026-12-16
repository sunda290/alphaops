import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://alphaops.cloud'
  const now  = new Date()

  return [
    { url: base,              lastModified: now, changeFrequency: 'weekly',  priority: 1.0, alternates: { languages: { 'pt-BR': base, en: `${base}/en` } } },
    { url: `${base}/en`,      lastModified: now, changeFrequency: 'weekly',  priority: 1.0, alternates: { languages: { 'pt-BR': base, en: `${base}/en` } } },
    { url: `${base}/alphaops`,  lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/hotelaria`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
  ]
}
