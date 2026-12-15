'use client'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

export default function Nav({ variant = 'default' }: { variant?: string }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navStyle: React.CSSProperties = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    padding: '16px 40px', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between',
    background: scrolled ? 'rgba(0,0,0,0.92)' : 'transparent',
    borderBottom: scrolled ? '1px solid #222220' : '1px solid transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    transition: 'all 0.3s',
  }

  return (
    <nav style={navStyle}>
      <Link href="/" style={{ display: 'flex', alignItems: 'center' }}>
        <Image
          src="/logo.png"
          alt="AlphaOps"
          width={130}
          height={38}
          style={{ objectFit: 'contain', filter: 'brightness(0) invert(1)' }}
          priority
        />
      </Link>
      {variant === 'home' && (
        <div className="nav-home-links" style={{ display: 'flex', gap: 28 }}>
          {[['#solucoes', 'Soluções'], ['#como-funciona', 'Como funciona'], ['#faq', 'FAQ']].map(([h, t]) => (
            <a key={h} href={h} style={{ fontFamily: 'Share Tech Mono, monospace', fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#b5b2a8' }}>{t}</a>
          ))}
        </div>
      )}
      <Link
        href={variant === 'home'
          ? 'https://wa.me/13658833888?text=' + encodeURIComponent('Olá, André! Vim pelo site da AlphaOps e quero entender o que dá para automatizar no meu negócio.')
          : 'https://cal.com/andre-oliveira-s290/diagnostico-estrategico'}
        style={{
          fontFamily: 'Barlow Condensed, sans-serif',
          fontWeight: 700, fontSize: 13,
          letterSpacing: '0.1em', textTransform: 'uppercase',
          color: '#000', background: '#c9a84c', padding: '10px 22px',
        }}
      >
        {variant === 'home' ? 'Falar no WhatsApp' : 'Diagnóstico Gratuito'}
      </Link>
    </nav>
  )
}

