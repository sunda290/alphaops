import { NextRequest, NextResponse } from 'next/server'

const ROTAS_PROTEGIDAS_ADMIN = ['/admin', '/assistente']
const ROTAS_PROTEGIDAS_PONTA = ['/ponta-de-lanca']
const ROTAS_AUTH = ['/login', '/signup']

const LANG_COOKIE = 'alphaops-lang'
const BOT_UA = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|linkedin|telegram|preview|lighthouse/i

/** Home: português para quem está no Brasil, inglês para o resto do mundo.
 *  A escolha manual (botão PT | EN → ?lang=pt|en) fica num cookie e vale sobre o país. */
function idiomaDaHome(req: NextRequest) {
  const { pathname, searchParams } = req.nextUrl
  const escolha = searchParams.get('lang')

  if (escolha === 'pt' || escolha === 'en') {
    const url = req.nextUrl.clone()
    url.searchParams.delete('lang')
    url.pathname = escolha === 'en' ? '/en' : '/'
    const res = NextResponse.redirect(url)
    res.cookies.set(LANG_COOKIE, escolha, { maxAge: 60 * 60 * 24 * 365, path: '/', sameSite: 'lax' })
    return res
  }

  if (pathname !== '/') return NextResponse.next()
  if (BOT_UA.test(req.headers.get('user-agent') ?? '')) return NextResponse.next()

  const salvo = req.cookies.get(LANG_COOKIE)?.value
  const pais = req.headers.get('x-vercel-ip-country') // só existe na Vercel
  const ingles = salvo ? salvo === 'en' : Boolean(pais && pais !== 'BR')

  if (ingles) {
    const url = req.nextUrl.clone()
    url.pathname = '/en'
    return NextResponse.redirect(url)
  }
  return NextResponse.next()
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl
  if (pathname === '/' || pathname === '/en') return idiomaDaHome(req)
  const token = req.cookies.get('alphaops-token')?.value
  const role  = req.cookies.get('alphaops-role')?.value

  if (ROTAS_PROTEGIDAS_ADMIN.some(r => pathname.startsWith(r))) {
    if (!token || role !== 'admin') {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  if (ROTAS_PROTEGIDAS_PONTA.some(r => pathname.startsWith(r))) {
    if (!token || (role !== 'ponta_de_lanca' && role !== 'admin')) {
      return NextResponse.redirect(new URL('/login', req.url))
    }
  }

  if (ROTAS_AUTH.includes(pathname) && token) {
    if (role === 'admin') return NextResponse.redirect(new URL('/admin', req.url))
    if (role === 'ponta_de_lanca') return NextResponse.redirect(new URL('/ponta-de-lanca', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/',
    '/en',
    '/admin/:path*',
    '/assistente/:path*',
    '/ponta-de-lanca/:path*',
    '/login',
    '/signup',
  ],
}
