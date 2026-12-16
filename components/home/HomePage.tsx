import { Fragment } from 'react'
import { Inter_Tight } from 'next/font/google'
import Nav from '@/components/layout/Nav'
import { NeuralCloud, DriftField } from '@/components/ui/NeuralCloud'
import { STACK, type HomeCopy } from '@/content/home'
import styles from '@/app/page.module.css'

const interTight = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-dala' })

/** "linha 1\nlinha 2 *destaque*" → JSX com <br/> e <em> */
function Rich({ text }: { text: string }) {
  const lines = text.split('\n')
  return (
    <>
      {lines.map((line, i) => (
        <Fragment key={i}>
          {line.split(/(\*[^*]+\*)/).map((part, j) =>
            part.startsWith('*') && part.endsWith('*')
              ? <em key={j}>{part.slice(1, -1)}</em>
              : <Fragment key={j}>{part}</Fragment>,
          )}
          {i < lines.length - 1 && <br />}
        </Fragment>
      ))}
    </>
  )
}

export default function HomePage({ c }: { c: HomeCopy }) {
  const wa = 'https://wa.me/13658833888?text=' + encodeURIComponent(c.whatsMsg)

  return (
    <div className={`${interTight.variable} ${styles.dala}`}>
      <Nav variant="home" home={{ links: c.nav.links, cta: c.nav.cta, ctaHref: wa, switchLabel: c.nav.switchLabel, switchHref: c.nav.switchHref, switchTitle: c.nav.switchTitle }} />

      {/* HERO */}
      <section className={styles.dHero} id="hero">
        <DriftField className={styles.dDrift} />
        <div className={styles.dHeroInner}>
          <div className={styles.dHeroText}>
            <h1 className={styles.dH1}><span>{c.hero.l1}</span> <span>{c.hero.l2}</span></h1>
            <p className={styles.dEyebrow}>{c.hero.eyebrow}</p>
            <p className={styles.dSub}>{c.hero.sub}</p>
            <div className={styles.dBtns}>
              <a href={wa} className={styles.dPill} target="_blank" rel="noopener">{c.hero.cta}</a>
              <a href="#solucoes" className={styles.dLink}>{c.hero.secondary}</a>
            </div>
          </div>
          <div className={styles.dVisual}>
            <NeuralCloud className={styles.dCloud} />
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section className={styles.dStats}>
        <div className="container">
          <div className={styles.dStatsGrid}>
            {c.stats.map(r => (
              <div key={r.n} className={styles.dStat}>
                <div className={styles.dStatN}>{r.n}</div>
                <div className={styles.dStatL}>{r.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className={styles.stack}>
        <div className="container">
          <span className="mono">{c.stackLabel}</span>
        </div>
        <div className={styles.marquee}>
          <div className={styles.marqueeTrack}>
            {[...STACK, ...STACK].map((s, i) => <span key={i}>{s}</span>)}
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section className={`${styles.section} ${styles.sectionDark}`} id="problema">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">{c.problem.label}</span></div>
          <h2 className={styles.sectionH2}><Rich text={c.problem.h2} /></h2>
          <p className={styles.sectionLead}>{c.problem.lead}</p>
          <div className={styles.dorGrid3}>
            {c.problem.pains.map(d => (
              <div key={d.t} className={styles.dorCard}>
                <strong>{d.t}</strong>
                <p>{d.d}</p>
              </div>
            ))}
          </div>
          <p className={styles.virada}>{c.problem.turn}</p>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section className={styles.section} id="solucoes">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">{c.solutions.label}</span></div>
          <h2 className={styles.sectionH2}><Rich text={c.solutions.h2} /></h2>
          <p className={styles.sectionLead}>{c.solutions.lead}</p>
          <div className={styles.solGrid}>
            {c.solutions.items.map(s => (
              <div key={s.n} className={styles.solCard}>
                <div className={styles.produtoNum}>{`// ${s.n}`}</div>
                <h3 className={styles.produtoTitle}>{s.t}</h3>
                <p className={styles.produtoDesc}>{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className={`${styles.section} ${styles.sectionDark}`} id="como-funciona">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">{c.steps.label}</span></div>
          <h2 className={styles.sectionH2}><Rich text={c.steps.h2} /></h2>
          <p className={styles.sectionLead}>{c.steps.lead}</p>
          <div className={styles.passosGrid}>
            {c.steps.items.map(p => (
              <div key={p.n} className={styles.step}>
                <div className={styles.stepNum}>{p.n}</div>
                <div>
                  <div className={styles.stepTitle}>{p.t}</div>
                  <p className={styles.stepDesc}>{p.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className={styles.section} id="diferenciais">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">{c.diffs.label}</span></div>
          <h2 className={styles.sectionH2}><Rich text={c.diffs.h2} /></h2>
          <div className={styles.solGrid}>
            {c.diffs.items.map(d => (
              <div key={d.t} className={styles.solCard}>
                <h3 className={styles.produtoTitle}>{d.t}</h3>
                <p className={styles.produtoDesc}>{d.d}</p>
              </div>
            ))}
          </div>

          <div className={styles.founder}>
            <div className={styles.credentialBadge}>⬡</div>
            <div>
              <strong>{c.diffs.founderTitle}</strong>
              <p>{c.diffs.founderText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CONVERSA INICIAL */}
      <section className={`${styles.section} ${styles.sectionDark}`} id="conversa">
        <div className="container">
          <div className={styles.conversaGrid}>
            <div>
              <div className={styles.sectionLabel}><span className="mono">{c.talk.label}</span></div>
              <h2 className={styles.sectionH2}><Rich text={c.talk.h2} /></h2>
            </div>
            <div className={styles.briefingBox}>
              <ul className={styles.checkList}>
                {c.talk.items.map(t => <li key={t}>{t}</li>)}
              </ul>
              <a href={wa} className={styles.btnPrimary} target="_blank" rel="noopener">{c.talk.cta}</a>
              <a href={c.calUrl} className={styles.btnSecondary} style={{ marginLeft: 24 }}>{c.talk.cal}</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} id="faq">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">{c.faq.label}</span></div>
          <h2 className={styles.sectionH2}><Rich text={c.faq.h2} /></h2>
          <div className={styles.faqList}>
            {c.faq.items.map(f => (
              <details key={f.q} className={styles.faqItem}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className={styles.ctaFinal}>
        <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
          <h2 className={styles.ctaH2}><Rich text={c.final.h2} /></h2>
          <p className={styles.ctaSub}>{c.final.sub}</p>
          <a href={wa} className={styles.btnPrimary} target="_blank" rel="noopener">{c.final.cta}</a>
          <div className={styles.ctaNote}>{c.final.note}</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerCols}>
            <div>
              <div className={styles.footerLogo}>Alpha<span>Ops</span></div>
              <p className={styles.footerAbout}>{c.footer.about}</p>
              <p className={styles.footerAbout}>
                <a href="mailto:andre@alphaops.cloud">andre@alphaops.cloud</a> · <a href={wa} target="_blank" rel="noopener">+1 (365) 883-3888</a>
              </p>
            </div>
            <div className={styles.footerLinks}>
              {c.footer.links.map(([h, t]) => <a key={h} href={h}>{t}</a>)}
            </div>
          </div>
          <div className={styles.footerCopy}>{c.footer.copy}</div>
        </div>
      </footer>
    </div>
  )
}
