// Conteúdo da home em PT e EN. O layout é único: components/home/HomePage.tsx
// Nos títulos, o trecho entre *asteriscos* sai destacado (dourado) e "\n" quebra linha.

export type Lang = 'pt' | 'en'

export type HomeCopy = {
  lang: Lang
  whatsMsg: string
  calUrl: string
  nav: { links: [string, string][]; cta: string; switchLabel: string; switchHref: string; switchTitle: string }
  hero: { l1: string; l2: string; eyebrow: string; sub: string; cta: string; secondary: string }
  stats: { n: string; l: string }[]
  stackLabel: string
  problem: { label: string; h2: string; lead: string; pains: { t: string; d: string }[]; turn: string }
  solutions: { label: string; h2: string; lead: string; items: { n: string; t: string; d: string }[] }
  steps: { label: string; h2: string; lead: string; items: { n: string; t: string; d: string }[] }
  diffs: { label: string; h2: string; items: { t: string; d: string }[]; founderTitle: string; founderText: string }
  talk: { label: string; h2: string; items: string[]; cta: string; cal: string }
  faq: { label: string; h2: string; items: { q: string; a: string }[] }
  final: { h2: string; sub: string; cta: string; note: string }
  footer: { about: string; links: [string, string][]; copy: string }
}

const STACK_SHARED = ['Claude', 'Anthropic', 'OpenAI', 'WhatsApp Cloud API', 'n8n', 'Make', 'Next.js', 'React', 'Vercel', 'Supabase', 'Firebase', 'Postgres']
export const STACK = STACK_SHARED

export const PT: HomeCopy = {
  lang: 'pt',
  whatsMsg: 'Olá, André! Vim pelo site da AlphaOps e quero entender o que dá para automatizar no meu negócio.',
  calUrl: 'https://cal.com/andre-oliveira-s290/diagnostico-estrategico',
  nav: {
    links: [['#solucoes', 'Soluções'], ['#como-funciona', 'Como funciona'], ['#faq', 'FAQ']],
    cta: 'Falar no WhatsApp',
    switchLabel: 'EN',
    switchHref: '/en?lang=en',
    switchTitle: 'English version',
  },
  hero: {
    l1: 'Coloque a IA',
    l2: 'para operar.',
    eyebrow: 'Pare de fazer tudo no braço. Comece a escalar.',
    sub: 'A AlphaOps cria agentes de IA que atendem, vendem e qualificam no WhatsApp 24/7, automatiza os processos repetitivos e constrói os sistemas que a sua operação precisa para crescer sem caos.',
    cta: 'Conversar no WhatsApp',
    secondary: 'Ver soluções',
  },
  stats: [
    { n: '24/7', l: 'atendimento no ar, sem fila, sem folga e sem feriado' },
    { n: 'Segundos', l: 'para o lead receber a primeira resposta no WhatsApp' },
    { n: 'Zero', l: 'mensagens esquecidas: todo contato tem dono e próximo passo' },
    { n: 'Tudo', l: 'registrado: cada conversa e pedido vira dado no seu sistema' },
  ],
  stackLabel: 'A stack por trás de cada sistema que colocamos em produção',
  problem: {
    label: 'O problema',
    h2: 'Você virou o gargalo\ndo *próprio negócio.*',
    lead: 'Cada mensagem sem resposta é uma venda que esfria. Cada tarefa repetitiva é uma hora a menos pensando no negócio. E crescer passa a significar contratar mais.',
    pains: [
      { t: 'Lead que espera, esfria', d: 'Quem responde primeiro leva o cliente. Respondendo na mão, entre uma tarefa e outra, a resposta chega quando ele já fechou com outro.' },
      { t: 'Tudo depende de você', d: 'Orçamento, follow-up, cobrança, planilha. Se você tira dois dias de folga, a operação para junto.' },
      { t: 'Crescer virou contratar', d: 'Mais demanda significa mais gente, mais retrabalho e mais erro. O faturamento sobe e a margem não acompanha.' },
    ],
    turn: 'A saída não é trabalhar mais horas. É colocar inteligência no operacional.',
  },
  solutions: {
    label: 'Soluções',
    h2: 'Tudo o que a sua operação\nprecisa, *num lugar só.*',
    lead: 'Seis frentes que funcionam juntas, em vez de ferramentas soltas que você amarra na mão.',
    items: [
      { n: '01', t: 'Agentes de IA no WhatsApp', d: 'Atendem, qualificam, tiram dúvidas, recebem pedidos e passam para um humano na hora certa. Funcionam também no site e no Instagram.' },
      { n: '02', t: 'Automação de processos', d: 'n8n e Make ligando CRM, planilhas, e-mail, cobrança e disparos. O que hoje é copiar e colar passa a acontecer sozinho.' },
      { n: '03', t: 'Sites e páginas de venda', d: 'Sites institucionais e landing pages rápidas, feitas para converter, já ligadas ao seu WhatsApp e ao seu CRM.' },
      { n: '04', t: 'Integração de sistemas', d: 'Suas ferramentas conversando entre si. O dado entra uma vez e aparece em todo lugar onde precisa, sem retrabalho.' },
      { n: '05', t: 'Software sob medida', d: 'Plataformas SaaS, ERP-light, painéis, portais de cliente e apps web. Do MVP ao sistema que aguenta crescer.' },
      { n: '06', t: 'Consultoria em IA', d: 'Para quem quer decidir antes de construir: o que automatizar, com qual ferramenta, em que ordem e com que retorno.' },
    ],
  },
  steps: {
    label: 'Como funciona',
    h2: 'Do diagnóstico ao\n*piloto automático* em 4 etapas.',
    lead: 'Nenhuma complicação técnica do seu lado. Nós desenhamos, construímos e mantemos. Você acompanha o resultado.',
    items: [
  { n: '01', t: 'Reconhecimento', d: 'Uma conversa para mapear seu funil, seus gargalos e onde a IA devolve mais tempo e dinheiro. Você sai com um plano, antes de qualquer contrato.' },
  { n: '02', t: 'Planejamento', d: 'Desenho da solução sob medida: agentes, automações e integrações com o WhatsApp, o CRM e as ferramentas que você já usa.' },
  { n: '03', t: 'Execução', d: 'Construção, integração e testes. O sistema entra em produção funcionando, com documentação e com você acompanhando cada etapa.' },
  { n: '04', t: 'Sustentação', d: 'Monitoramento, ajustes e evolução. O sistema melhora com o uso e acompanha o crescimento sem exigir equipe nova.' },
    ],
  },
  diffs: {
    label: 'Diferenciais',
    h2: 'Não é mais uma ferramenta\npara você operar. *É quem opera por você.*',
    items: [
  { t: 'Usamos o que vendemos', d: 'O atendimento da própria AlphaOps é feito pela Alpha, um agente de IA no WhatsApp construído com a mesma stack que entregamos aos clientes.' },
  { t: 'Sistema, não peça solta', d: 'Agente, automação e software são pensados juntos desde o primeiro dia, para o dado andar de ponta a ponta sem você amarrar nada na mão.' },
  { t: 'Retorno primeiro', d: 'A pergunta que guia cada projeto: o que se paga mais rápido? Isso entra primeiro. O resto espera a vez.' },
  { t: 'Sem amarras', d: 'As contas, os números e os acessos ficam no seu nome, com documentação. Se um dia quiser seguir com outro time, você segue.' },
  { t: 'Disciplina de missão', d: 'Planejamento, execução e prestação de contas com método de quem passou décadas no Exército. Prazo combinado é prazo cumprido.' },
  { t: 'Do plano à operação', d: 'Não entregamos um relatório e sumimos. Acompanhamos do diagnóstico até o sistema rodando e dando resultado.' },
    ],
    founderTitle: 'Quem está por trás: André Oliveira',
    founderText: 'Coronel R/1 do Exército Brasileiro (AMAN 1996), técnico em sistemas formado no Canadá. Fundou a AlphaOps para levar a disciplina de planejamento militar para dentro de empresas, com IA e desenvolvimento full stack. Você fala direto com ele.',
  },
  talk: {
    label: 'Conversa inicial',
    h2: 'Descubra onde a IA\n*destrava crescimento*\nno seu negócio.',
    items: [
      'O mapa dos gargalos do seu atendimento e das suas vendas',
      'A ordem certa: o que automatizar primeiro e o que pode esperar',
      'Um plano de ação com retorno estimado, antes de qualquer contrato',
    ],
    cta: 'Conversar no WhatsApp',
    cal: 'ou agendar uma chamada',
  },
  faq: {
    label: 'FAQ',
    h2: 'Antes de chamar\nno *WhatsApp.*',
    items: [
  { q: 'Quanto custa um projeto?', a: 'Depende do escopo. Um agente de atendimento é um projeto; uma operação com automações, integrações e painel é outro. Na conversa inicial dimensionamos o seu caso e mostramos o retorno esperado. Você nunca recebe um número solto, e sim o que ele resolve e em quanto tempo tende a se pagar.' },
  { q: 'A AlphaOps faz só agente de WhatsApp?', a: 'Não. Atuamos em seis frentes: agentes de IA, automação de processos, sites e páginas de venda, integração de sistemas, software sob medida e consultoria. No diagnóstico indicamos a combinação que resolve o seu caso, sem empurrar pacote fechado.' },
  { q: 'Quanto tempo leva para ficar no ar?', a: 'Um agente de WhatsApp costuma entrar em produção em poucas semanas. Automações, integrações e software sob medida levam mais, conforme a complexidade. Trabalhamos em etapas, para você ver algo funcionando cedo em vez de esperar meses.' },
  { q: 'Funciona para o meu segmento?', a: 'Se o seu negócio atende, vende ou faz follow-up por mensagem, funciona: comércio, serviços, clínicas, escritórios, imobiliárias, hotelaria, importação e indústria. O agente é treinado com as regras, os produtos e o tom de voz da sua empresa.' },
  { q: 'Preciso entender de tecnologia?', a: 'Não. Desenho, construção, integração e manutenção são com a gente. Você acompanha pelos resultados e fala direto comigo quando quiser ajustar alguma coisa.' },
  { q: 'Vou ficar preso a vocês?', a: 'Não. Você recebe a documentação e mantém o controle das suas contas, números e integrações. Os acessos são seus.' },
  { q: 'Já uso CRM e outras ferramentas. Preciso trocar?', a: 'Normalmente não. Integramos ao que você já usa e colocamos a camada de automação por cima. Você aproveita o que já investiu.' },
  { q: 'E os dados dos meus clientes?', a: 'Tratamos os dados conforme a LGPD, coletamos só o necessário para operar e mantemos tudo dentro das suas próprias contas e ferramentas. Nada de base paralela.' },
    ],
  },
  final: {
    h2: 'Seu concorrente já está automatizando.\n*E você?*',
    sub: 'Uma conversa rápida no WhatsApp já mostra o que dá para colocar no automático primeiro.',
    cta: 'Conversar no WhatsApp',
    note: 'Sem compromisso · Atendimento direto com o André',
  },
  footer: {
    about: 'Agentes de IA, automação e software sob medida para empresas que querem crescer sem caos. Atendimento 100% online, no Brasil e no Canadá.',
    links: [['#solucoes', 'Soluções'], ['#como-funciona', 'Como funciona'], ['#faq', 'FAQ'], ['/hotelaria', 'Hotelaria'], ['/alphaops', 'Plataforma AlphaOps'], ['/en?lang=en', 'English']],
    copy: '© 2026 AlphaOps · André Oliveira',
  },
}

export const EN: HomeCopy = {
  lang: 'en',
  whatsMsg: "Hi André! I found AlphaOps on your website and I'd like to see what we could automate in my business.",
  calUrl: 'https://cal.com/andre-oliveira-s290/strategic-assessment',
  nav: {
    links: [['#solucoes', 'Solutions'], ['#como-funciona', 'How it works'], ['#faq', 'FAQ']],
    cta: 'Chat on WhatsApp',
    switchLabel: 'PT',
    switchHref: '/?lang=pt',
    switchTitle: 'Versão em português',
  },
  hero: {
    l1: 'Put AI',
    l2: 'to work.',
    eyebrow: 'Stop doing everything by hand. Start scaling.',
    sub: 'AlphaOps builds AI agents that answer, sell and qualify leads on WhatsApp 24/7, automates your repetitive processes and builds the systems your operation needs to grow without chaos.',
    cta: 'Chat on WhatsApp',
    secondary: 'See solutions',
  },
  stats: [
    { n: '24/7', l: 'always on: no queue, no days off, no holidays' },
    { n: 'Seconds', l: 'for a new lead to get the first reply on WhatsApp' },
    { n: 'Zero', l: 'forgotten messages: every contact has an owner and a next step' },
    { n: 'Everything', l: 'on record: every conversation and order becomes data in your system' },
  ],
  stackLabel: 'The stack behind every system we put into production',
  problem: {
    label: 'The problem',
    h2: "You've become the bottleneck\nof *your own business.*",
    lead: 'Every unanswered message is a sale going cold. Every repetitive task is an hour less spent on the business. And growing starts to mean hiring more people.',
    pains: [
      { t: 'Leads that wait go cold', d: 'Whoever replies first wins the customer. When you answer by hand between other tasks, they have already signed with someone else.' },
      { t: 'Everything depends on you', d: 'Quotes, follow-ups, invoicing, spreadsheets. Take two days off and the whole operation stops with you.' },
      { t: 'Growth means more payroll', d: 'More demand means more people, more rework and more mistakes. Revenue goes up and margins do not follow.' },
    ],
    turn: 'The answer is not working longer hours. It is putting intelligence into operations.',
  },
  solutions: {
    label: 'Solutions',
    h2: 'Everything your operation\nneeds, *in one place.*',
    lead: 'Six services that work together, instead of disconnected tools you have to stitch together yourself.',
    items: [
      { n: '01', t: 'AI agents on WhatsApp', d: 'They answer, qualify, handle questions, take orders and hand off to a human at the right moment. They also work on your website and Instagram.' },
      { n: '02', t: 'Process automation', d: 'n8n and Make connecting your CRM, spreadsheets, email, invoicing and outreach. What is copy-and-paste today starts happening on its own.' },
      { n: '03', t: 'Websites and landing pages', d: 'Fast business websites and landing pages built to convert, already connected to your WhatsApp and your CRM.' },
      { n: '04', t: 'Systems integration', d: 'Your tools talking to each other. Data is entered once and shows up everywhere it is needed, with no rework.' },
      { n: '05', t: 'Custom software', d: 'SaaS platforms, lightweight ERPs, dashboards, client portals and web apps. From MVP to a system built to scale.' },
      { n: '06', t: 'AI consulting', d: 'For teams that want to decide before they build: what to automate, with which tools, in what order and with what return.' },
    ],
  },
  steps: {
    label: 'How it works',
    h2: 'From assessment to\n*autopilot* in 4 steps.',
    lead: 'No technical hassle on your side. We design, build and maintain. You follow the results.',
    items: [
      { n: '01', t: 'Reconnaissance', d: 'A conversation to map your funnel, your bottlenecks and where AI gives you back the most time and money. You leave with a plan, before any contract.' },
      { n: '02', t: 'Planning', d: 'A tailored solution design: agents, automations and integrations with WhatsApp, your CRM and the tools you already use.' },
      { n: '03', t: 'Execution', d: 'Build, integration and testing. The system goes live working, documented, and with you following every step.' },
      { n: '04', t: 'Sustainment', d: 'Monitoring, tuning and improvements. The system gets better with use and keeps up with your growth without requiring new staff.' },
    ],
  },
  diffs: {
    label: 'Why AlphaOps',
    h2: 'Not another tool\nfor you to run. *It runs things for you.*',
    items: [
      { t: 'We use what we sell', d: "AlphaOps' own customer service is handled by Alpha, an AI agent on WhatsApp built on the same stack we deliver to clients." },
      { t: 'A system, not loose parts', d: 'Agent, automation and software are designed together from day one, so data flows end to end without you tying things together by hand.' },
      { t: 'Return first', d: 'The question behind every project: what pays for itself fastest? That goes first. Everything else waits its turn.' },
      { t: 'No lock-in', d: 'Accounts, phone numbers and access stay in your name, with documentation. If you ever want to move on with another team, you can.' },
      { t: 'Mission discipline', d: 'Planning, execution and accountability with the method of someone who spent decades in the Army. A committed deadline is a met deadline.' },
      { t: 'From plan to operation', d: 'We do not hand over a report and disappear. We stay with you from assessment until the system is running and delivering results.' },
    ],
    founderTitle: 'Who is behind it: André Oliveira',
    founderText: 'Retired Colonel of the Brazilian Army (AMAN, class of 1996) and a systems technician trained in Canada. He founded AlphaOps to bring military planning discipline into businesses, with AI and full-stack development. You talk to him directly.',
  },
  talk: {
    label: 'First conversation',
    h2: 'Find out where AI\n*unlocks growth*\nin your business.',
    items: [
      'A map of the bottlenecks in your customer service and sales',
      'The right order: what to automate first and what can wait',
      'An action plan with an estimated return, before any contract',
    ],
    cta: 'Chat on WhatsApp',
    cal: 'or book a call',
  },
  faq: {
    label: 'FAQ',
    h2: 'Before you\n*message us.*',
    items: [
      { q: 'How much does a project cost?', a: 'It depends on the scope. A customer service agent is one project; an operation with automations, integrations and a dashboard is another. In the first conversation we size your case and show the expected return. You never get a number on its own, but what it solves and how soon it tends to pay for itself.' },
      { q: 'Does AlphaOps only build WhatsApp agents?', a: 'No. We work across six areas: AI agents, process automation, websites and landing pages, systems integration, custom software and consulting. In the assessment we recommend the combination that solves your case, with no fixed package pushed on you.' },
      { q: 'How long until it goes live?', a: 'A WhatsApp agent usually goes into production within a few weeks. Automations, integrations and custom software take longer, depending on complexity. We work in stages, so you see something working early instead of waiting months.' },
      { q: 'Does it work for my industry?', a: 'If your business answers, sells or follows up by message, yes: retail, services, clinics, professional offices, real estate, hospitality, import and manufacturing. The agent is trained on your company’s rules, products and tone of voice.' },
      { q: 'Do I need to be technical?', a: 'No. Design, build, integration and maintenance are on us. You follow the results and talk to me directly whenever you want to adjust something.' },
      { q: 'Will I be locked in?', a: 'No. You get the documentation and keep control of your accounts, phone numbers and integrations. The access is yours.' },
      { q: 'I already use a CRM and other tools. Do I have to switch?', a: 'Usually not. We integrate with what you already use and add the automation layer on top, so you keep what you have already invested in.' },
      { q: 'What about my customers’ data?', a: 'We handle personal information in line with Canadian privacy law (PIPEDA), collect only what is needed to operate and keep everything inside your own accounts and tools. No parallel databases.' },
    ],
  },
  final: {
    h2: 'Your competitors are already automating.\n*Are you?*',
    sub: 'A quick WhatsApp conversation is enough to show what you can put on autopilot first.',
    cta: 'Chat on WhatsApp',
    note: 'No commitment · You talk directly to André',
  },
  footer: {
    about: 'AI agents, automation and custom software for businesses that want to grow without chaos. 100% remote, serving Canada and Brazil.',
    links: [['#solucoes', 'Solutions'], ['#como-funciona', 'How it works'], ['#faq', 'FAQ'], ['/?lang=pt', 'Português']],
    copy: '© 2026 AlphaOps · André Oliveira',
  },
}
