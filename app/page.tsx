import type { Metadata } from 'next'
import HomePage from '@/components/home/HomePage'
import { PT } from '@/content/home'

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
    languages: { 'pt-BR': '/', en: '/en', 'x-default': '/' },
  },
}

export default function Home() {
  return <HomePage c={PT} />
}
