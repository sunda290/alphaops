# DNA visual — referência "Dala" (Pinterest pin 418905202857789895)

Fonte: https://br.pinterest.com/pin/418905202857789895/ (landing page da Dala, ferramenta de IA para equipes).
Aplicado em: home do alphaops.cloud (branch `visual-dala`).

## 1. Paleta (60/30/10)
| Papel | Hex aprox. | Uso |
|---|---|---|
| 60 — fundo | `#050507` preto azulado | página inteira, sem cinza de seção |
| 30 — texto | `#F4F4F5` branco / `#A1A1AA` cinza médio | títulos / corpo e nav |
| 10 — acento de ação | `#7C4DFF` violeta | botões em pílula (CTA) |
| acento editorial | `#F5B820` amarelo-ouro | eyebrow em caixa alta, palavras-chave |
| partículas | `#F5C518` amarelo, `#FFFFFF`, `#A78BFA` violeta, `#2DD4BF` verde-água, `#E879F9` magenta | nuvem de triângulos |

Harmonia: fundo neutro escuro + **complementares violeta × amarelo** (split-complementar com verde-água). O amarelo casa com o dourado histórico da AlphaOps, então a marca não se perde.

## 2. Tipografia
- Família: grotesca neo-grotesk de contraste baixo (na ref., algo como Neue Haas / Inter Display). Usamos **Inter Tight** (Google Fonts).
- Título: peso 400–500, **caixa normal (sentence case)**, tracking negativo (−0.045em), entrelinha 0.95, tamanho enorme (até ~120 px).
- Eyebrow: 12–13 px, peso 600, **caixa alta**, tracking +0.06em, amarelo.
- Corpo: 17–18 px, peso 400, cinza claro, entrelinha 1.55.
- Nav e botões: caixa alta, 13 px, peso 500–600.

## 3. Molduras / caixas
- Botões: **pílula** (radius 999px), violeta sólido, sem borda, brilho suave (`box-shadow` violeta difuso) no hover.
- Cartões: quase invisíveis — fundo `rgba(255,255,255,0.03)`, borda 1px `rgba(255,255,255,0.08)`, raio 20px. Sem sombra dura, sem textura.

## 4. Organização
- Hero em **grid 45/55**: texto à esquerda, objeto-herói 3D sangrando à direita.
- Muito respiro, alinhamento à esquerda, hierarquia de 3 níveis (título gigante → eyebrow → parágrafo → CTA).
- Nav minimalista: logo à esquerda, 3 links em caixa alta + CTA pílula à direita.

## 5. Movimento
- Objeto-herói: **nuvem de partículas (point cloud) em forma de cérebro**, cada partícula um triângulo em contorno; rotação lenta contínua em Y (câmera orbital), leve parallax com o mouse.
- Fundo: triângulos maiores em contorno, flutuando com **profundidade de campo** (alguns grandes e desfocados).
- Easing de entrada: ease-out exponencial (expo.out), fade + subida curta.
- Respeitar `prefers-reduced-motion` (nuvem estática).

## Elementos assinatura
- Triângulo em contorno como "átomo" visual (ecoa o "A" da AlphaOps).
- Aberração cromática nas bordas da nuvem (amarelo na borda, branco no miolo, violeta/verde-água espalhados).

## Tradução para a AlphaOps
- Cérebro de triângulos = "inteligência que opera o negócio" (agentes de IA).
- Violeta entra só como cor de ação; amarelo-ouro fica como a cor de marca.
- Sai o visual militar condensado (Barlow Condensed caixa alta, grid verde). O tom militar fica no texto (Reconhecimento, Planejamento…), não no visual.

## Ajuste 2026-12-16 — paleta AlphaOps
O violeta da referência saiu. Ação (botões em pílula) = dourado `#c9a84c` (hover `#e0c06a`) com texto preto;
acento secundário = verde `#7bc85a` / `#5a9e42`. Partículas: dourado, branco quente `#EDE9E0` e verdes.
