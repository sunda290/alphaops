'use client'
import { useEffect } from 'react'

/** O layout raiz fixa lang="pt-BR"; nas páginas em inglês, troca o atributo no navegador. */
export default function HtmlLang({ lang }: { lang: string }) {
  useEffect(() => {
    const prev = document.documentElement.lang
    document.documentElement.lang = lang
    return () => { document.documentElement.lang = prev }
  }, [lang])
  return null
}
