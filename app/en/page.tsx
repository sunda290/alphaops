import type { Metadata } from 'next'
import HomePage from '@/components/home/HomePage'
import HtmlLang from '@/components/home/HtmlLang'
import { EN } from '@/content/home'

const title = 'AlphaOps — AI Agents and Automation for Businesses'
const description = 'AI agents that answer and sell on WhatsApp 24/7, process automation and custom software for businesses that want to grow without chaos. Serving Canada and Brazil.'

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/en',
    languages: { 'pt-BR': '/', en: '/en', 'x-default': '/' },
  },
  openGraph: {
    title,
    description,
    url: 'https://alphaops.cloud/en',
    siteName: 'AlphaOps',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: title }],
    locale: 'en_CA',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

export default function HomeEn() {
  return (
    <>
      <HtmlLang lang="en" />
      <HomePage c={EN} />
    </>
  )
}
