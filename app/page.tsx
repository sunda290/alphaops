import { Inter_Tight } from 'next/font/google'
import Nav from '@/components/layout/Nav'
import { NeuralCloud, DriftField } from '@/components/ui/NeuralCloud'
import styles from './page.module.css'

const interTight = Inter_Tight({ subsets: ['latin'], weight: ['300', '400', '500', '600'], variable: '--font-dala' })

const WHATSAPP_URL =
  'https://wa.me/13658833888?text=' +
  encodeURIComponent('Olá, André! Vim pelo site da AlphaOps e quero entender o que dá para automatizar no meu negócio.')
const CAL_URL = 'https://cal.com/andre-oliveira-s290/diagnostico-estrategico'

const STACK = ['Claude', 'Anthropic', 'OpenAI', 'WhatsApp Cloud API', 'n8n', 'Make', 'Next.js', 'React', 'Vercel', 'Supabase', 'Firebase', 'Postgres']

const RESULTADOS = [
  { n: '24/7', l: 'atendimento no ar, sem fila, sem folga e sem feriado' },
  { n: 'Segundos', l: 'para o lead receber a primeira resposta no WhatsApp' },
  { n: 'Zero', l: 'mensagens esquecidas: todo contato tem dono e próximo passo' },
  { n: 'Tudo', l: 'registrado: cada conversa e pedido vira dado no seu sistema' },
]

const DORES = [
  { t: 'Lead que espera, esfria', d: 'Quem responde primeiro leva o cliente. Respondendo na mão, entre uma tarefa e outra, a resposta chega quando ele já fechou com outro.' },
  { t: 'Tudo depende de você', d: 'Orçamento, follow-up, cobrança, planilha. Se você tira dois dias de folga, a operação para junto.' },
  { t: 'Crescer virou contratar', d: 'Mais demanda significa mais gente, mais retrabalho e mais erro. O faturamento sobe e a margem não acompanha.' },
]

const SOLUCOES = [
  { n: '01', t: 'Agentes de IA no WhatsApp', d: 'Atendem, qualificam, tiram dúvidas, recebem pedidos e passam para um humano na hora certa. Funcionam também no site e no Instagram.' },
  { n: '02', t: 'Automação de processos', d: 'n8n e Make ligando CRM, planilhas, e-mail, cobrança e disparos. O que hoje é copiar e colar passa a acontecer sozinho.' },
  { n: '03', t: 'Sites e páginas de venda', d: 'Sites institucionais e landing pages rápidas, feitas para converter, já ligadas ao seu WhatsApp e ao seu CRM.' },
  { n: '04', t: 'Integração de sistemas', d: 'Suas ferramentas conversando entre si. O dado entra uma vez e aparece em todo lugar onde precisa, sem retrabalho.' },
  { n: '05', t: 'Software sob medida', d: 'Plataformas SaaS, ERP-light, painéis, portais de cliente e apps web. Do MVP ao sistema que aguenta crescer.' },
  { n: '06', t: 'Consultoria em IA', d: 'Para quem quer decidir antes de construir: o que automatizar, com qual ferramenta, em que ordem e com que retorno.' },
]

const PASSOS = [
  { n: '01', t: 'Reconhecimento', d: 'Uma conversa para mapear seu funil, seus gargalos e onde a IA devolve mais tempo e dinheiro. Você sai com um plano, antes de qualquer contrato.' },
  { n: '02', t: 'Planejamento', d: 'Desenho da solução sob medida: agentes, automações e integrações com o WhatsApp, o CRM e as ferramentas que você já usa.' },
  { n: '03', t: 'Execução', d: 'Construção, integração e testes. O sistema entra em produção funcionando, com documentação e com você acompanhando cada etapa.' },
  { n: '04', t: 'Sustentação', d: 'Monitoramento, ajustes e evolução. O sistema melhora com o uso e acompanha o crescimento sem exigir equipe nova.' },
]

const DIFERENCIAIS = [
  { t: 'Usamos o que vendemos', d: 'O atendimento da própria AlphaOps é feito pela Alpha, um agente de IA no WhatsApp construído com a mesma stack que entregamos aos clientes.' },
  { t: 'Sistema, não peça solta', d: 'Agente, automação e software são pensados juntos desde o primeiro dia, para o dado andar de ponta a ponta sem você amarrar nada na mão.' },
  { t: 'Retorno primeiro', d: 'A pergunta que guia cada projeto: o que se paga mais rápido? Isso entra primeiro. O resto espera a vez.' },
  { t: 'Sem amarras', d: 'As contas, os números e os acessos ficam no seu nome, com documentação. Se um dia quiser seguir com outro time, você segue.' },
  { t: 'Disciplina de missão', d: 'Planejamento, execução e prestação de contas com método de quem passou décadas no Exército. Prazo combinado é prazo cumprido.' },
  { t: 'Do plano à operação', d: 'Não entregamos um relatório e sumimos. Acompanhamos do diagnóstico até o sistema rodando e dando resultado.' },
]

const FAQ = [
  { q: 'Quanto custa um projeto?', a: 'Depende do escopo. Um agente de atendimento é um projeto; uma operação com automações, integrações e painel é outro. Na conversa inicial dimensionamos o seu caso e mostramos o retorno esperado. Você nunca recebe um número solto, e sim o que ele resolve e em quanto tempo tende a se pagar.' },
  { q: 'A AlphaOps faz só agente de WhatsApp?', a: 'Não. Atuamos em seis frentes: agentes de IA, automação de processos, sites e páginas de venda, integração de sistemas, software sob medida e consultoria. No diagnóstico indicamos a combinação que resolve o seu caso, sem empurrar pacote fechado.' },
  { q: 'Quanto tempo leva para ficar no ar?', a: 'Um agente de WhatsApp costuma entrar em produção em poucas semanas. Automações, integrações e software sob medida levam mais, conforme a complexidade. Trabalhamos em etapas, para você ver algo funcionando cedo em vez de esperar meses.' },
  { q: 'Funciona para o meu segmento?', a: 'Se o seu negócio atende, vende ou faz follow-up por mensagem, funciona: comércio, serviços, clínicas, escritórios, imobiliárias, hotelaria, importação e indústria. O agente é treinado com as regras, os produtos e o tom de voz da sua empresa.' },
  { q: 'Preciso entender de tecnologia?', a: 'Não. Desenho, construção, integração e manutenção são com a gente. Você acompanha pelos resultados e fala direto comigo quando quiser ajustar alguma coisa.' },
  { q: 'Vou ficar preso a vocês?', a: 'Não. Você recebe a documentação e mantém o controle das suas contas, números e integrações. Os acessos são seus.' },
  { q: 'Já uso CRM e outras ferramentas. Preciso trocar?', a: 'Normalmente não. Integramos ao que você já usa e colocamos a camada de automação por cima. Você aproveita o que já investiu.' },
  { q: 'E os dados dos meus clientes?', a: 'Tratamos os dados conforme a LGPD, coletamos só o necessário para operar e mantemos tudo dentro das suas próprias contas e ferramentas. Nada de base paralela.' },
]

export default function Home() {
  return (
    <div className={`${interTight.variable} ${styles.dala}`}>
      <Nav variant="home" />

      {/* HERO */}
      <section className={styles.dHero} id="hero">
        <DriftField className={styles.dDrift} />
        <div className={styles.dHeroInner}>
          <div className={styles.dHeroText}>
            <h1 className={styles.dH1}><span>Coloque a IA</span> <span>para operar.</span></h1>
            <p className={styles.dEyebrow}>Pare de fazer tudo no braço. Comece a escalar.</p>
            <p className={styles.dSub}>
              A AlphaOps cria agentes de IA que atendem, vendem e qualificam no WhatsApp 24/7,
              automatiza os processos repetitivos e constrói os sistemas que a sua operação precisa
              para crescer sem caos.
            </p>
            <div className={styles.dBtns}>
              <a href={WHATSAPP_URL} className={styles.dPill} target="_blank" rel="noopener">Conversar no WhatsApp</a>
              <a href="#solucoes" className={styles.dLink}>Ver soluções</a>
            </div>
          </div>
          <div className={styles.dVisual}>
            <NeuralCloud className={styles.dCloud} />
          </div>
        </div>
      </section>

      {/* RESULTADOS */}
      <section className={styles.dStats} aria-label="O que o sistema entrega">
        <div className="container">
          <div className={styles.dStatsGrid}>
            {RESULTADOS.map(r => (
              <div key={r.n} className={styles.dStat}>
                <div className={styles.dStatN}>{r.n}</div>
                <div className={styles.dStatL}>{r.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STACK */}
      <section className={styles.stack} aria-label="Tecnologias">
        <div className="container">
          <span className="mono">A stack por trás de cada sistema que colocamos em produção</span>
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
          <div className={styles.sectionLabel}><span className="mono">O problema</span></div>
          <h2 className={styles.sectionH2}>Você virou o gargalo<br />do <em>próprio negócio.</em></h2>
          <p className={styles.sectionLead}>
            Cada mensagem sem resposta é uma venda que esfria. Cada tarefa repetitiva é uma hora a menos
            pensando no negócio. E crescer passa a significar contratar mais.
          </p>
          <div className={styles.dorGrid3}>
            {DORES.map(d => (
              <div key={d.t} className={styles.dorCard}>
                <strong>{d.t}</strong>
                <p>{d.d}</p>
              </div>
            ))}
          </div>
          <p className={styles.virada}>A saída não é trabalhar mais horas. É colocar inteligência no operacional.</p>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section className={styles.section} id="solucoes">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">Soluções</span></div>
          <h2 className={styles.sectionH2}>Tudo o que a sua operação<br />precisa, <em>num lugar só.</em></h2>
          <p className={styles.sectionLead}>Seis frentes que funcionam juntas, em vez de ferramentas soltas que você amarra na mão.</p>
          <div className={styles.solGrid}>
            {SOLUCOES.map(s => (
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
          <div className={styles.sectionLabel}><span className="mono">Como funciona</span></div>
          <h2 className={styles.sectionH2}>Do diagnóstico ao<br /><em>piloto automático</em> em 4 etapas.</h2>
          <p className={styles.sectionLead}>Nenhuma complicação técnica do seu lado. Nós desenhamos, construímos e mantemos. Você acompanha o resultado.</p>
          <div className={styles.passosGrid}>
            {PASSOS.map(p => (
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
          <div className={styles.sectionLabel}><span className="mono">Diferenciais</span></div>
          <h2 className={styles.sectionH2}>Não é mais uma ferramenta<br />para você operar. <em>É quem opera por você.</em></h2>
          <div className={styles.solGrid}>
            {DIFERENCIAIS.map(d => (
              <div key={d.t} className={styles.solCard}>
                <h3 className={styles.produtoTitle}>{d.t}</h3>
                <p className={styles.produtoDesc}>{d.d}</p>
              </div>
            ))}
          </div>

          <div className={styles.founder}>
            <div className={styles.credentialBadge}>⬡</div>
            <div>
              <strong>Quem está por trás: André Oliveira</strong>
              <p>
                Coronel R/1 do Exército Brasileiro (AMAN 1996), técnico em sistemas formado no Canadá.
                Fundou a AlphaOps para levar a disciplina de planejamento militar para dentro de empresas,
                com IA e desenvolvimento full stack. Você fala direto com ele.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONVERSA INICIAL */}
      <section className={`${styles.section} ${styles.sectionDark}`} id="conversa">
        <div className="container">
          <div className={styles.conversaGrid}>
            <div>
              <div className={styles.sectionLabel}><span className="mono">Conversa inicial</span></div>
              <h2 className={styles.sectionH2}>Descubra onde a IA<br /><em>destrava crescimento</em><br />no seu negócio.</h2>
            </div>
            <div className={styles.briefingBox}>
              <ul className={styles.checkList}>
                <li>O mapa dos gargalos do seu atendimento e das suas vendas</li>
                <li>A ordem certa: o que automatizar primeiro e o que pode esperar</li>
                <li>Um plano de ação com retorno estimado, antes de qualquer contrato</li>
              </ul>
              <a href={WHATSAPP_URL} className={styles.btnPrimary} target="_blank" rel="noopener">Conversar no WhatsApp →</a>
              <a href={CAL_URL} className={styles.btnSecondary} style={{ marginLeft: 24 }}>ou agendar uma chamada</a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className={styles.section} id="faq">
        <div className="container">
          <div className={styles.sectionLabel}><span className="mono">FAQ</span></div>
          <h2 className={styles.sectionH2}>Antes de chamar<br />no <em>WhatsApp.</em></h2>
          <div className={styles.faqList}>
            {FAQ.map(f => (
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
          <h2 className={styles.ctaH2}>
            Seu concorrente já está automatizando.<br /><em>E você?</em>
          </h2>
          <p className={styles.ctaSub}>
            Uma conversa rápida no WhatsApp já mostra o que dá para colocar no automático primeiro.
          </p>
          <a href={WHATSAPP_URL} className={styles.btnPrimary} target="_blank" rel="noopener">Conversar no WhatsApp →</a>
          <div className={styles.ctaNote}>Sem compromisso · Atendimento direto com o André</div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className={styles.footer}>
        <div className="container">
          <div className={styles.footerCols}>
            <div>
              <div className={styles.footerLogo}>Alpha<span>Ops</span></div>
              <p className={styles.footerAbout}>
                Agentes de IA, automação e software sob medida para empresas que querem crescer sem caos.
                Atendimento 100% online, no Brasil e no Canadá.
              </p>
              <p className={styles.footerAbout}>
                <a href="mailto:andre@alphaops.cloud">andre@alphaops.cloud</a> · <a href={WHATSAPP_URL} target="_blank" rel="noopener">+1 (365) 883-3888</a>
              </p>
            </div>
            <div className={styles.footerLinks}>
              <a href="#solucoes">Soluções</a>
              <a href="#como-funciona">Como funciona</a>
              <a href="#faq">FAQ</a>
              <a href="/hotelaria">Hotelaria</a>
              <a href="/alphaops">Plataforma AlphaOps</a>
            </div>
          </div>
          <div className={styles.footerCopy}>© 2026 AlphaOps · André Oliveira</div>
        </div>
      </footer>
    </div>
  )
}
