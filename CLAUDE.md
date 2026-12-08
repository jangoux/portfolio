# Portfólio Ivan Jangoux

Portfólio de Product Designer em React, publicado no GitHub Pages. Conteúdo em pt-BR (padrão), pt-PT, en, es e fr.

## Stack

- Vite + React + TypeScript
- Motion (antigo Framer Motion) para animações de interface e transições
- GSAP + ScrollTrigger para seções fixas e animações ligadas ao scroll
- Lenis para scroll suave
- MDX para os cases (`src/content/cases/*.mdx`), com componentes interativos no meio do texto
- React Router com `HashRouter` (o GitHub Pages não entende rotas do lado do cliente)
- react-i18next para os textos da interface (ver `src/i18n/README.md`)
- CSS Modules + variáveis CSS de `src/styles/tokens.css`. **Sem Tailwind**, sem CSS-in-JS.
- ESLint
- Deploy: GitHub Actions publicando no GitHub Pages a cada push na `main`

`vite.config.ts` precisa de `base: '/<nome-do-repo>/'`, ou `'/'` se o repositório for `<usuario>.github.io`. Imagens e arquivos estáticos ficam em `public/` e são referenciados com `import.meta.env.BASE_URL`.

## Estrutura

```
src/
├── app/                 App.tsx, rotas, providers (i18n, scroll suave)
├── components/
│   ├── ui/              peças genéricas: Button, Label, Divider, Container, Section, LanguageMenu, VisuallyHidden
│   ├── layout/          SiteHeader, SiteFooter, PageLayout
│   ├── home/            Hero, ClientStrip, CaseCard, CaseGrid, About, ContactBlock
│   ├── case/            CaseHero, CaseMeta, CaseTimeline, StickySection, Figure, Chart, Quote, Callout
│   └── illustration/    DeviceFrame (phone/laptop), MockSearchScreen, MockComponentsScreen, Tetromino
├── interactive/         demos dos cases (CtrlFDemo, McpEditorDemo, PuzzleBoard, AgentReadinessMeter)
├── content/
│   ├── cases/
│   │   ├── busca-legislacao/   case.pt-BR.mdx, case.en.mdx..., imagens/, dados/*.json
│   │   └── antichaos/
│   ├── cases.ts         lista dos cases com metadados (slug, ano, número de destaque, cor do card)
│   ├── clients.ts       empresas da faixa "Já colaborei com"
│   └── links.ts         email, LinkedIn, WhatsApp, CV
├── i18n/                locales.ts, detectLocale.ts, messages/<idioma>.json
├── hooks/               useLocale, useReducedMotion, useScrollProgress
├── pages/               HomePage, CasePage, NotFoundPage
└── styles/              tokens.css, reset.css, global.css (tipografia base, foco, links)
```

Os pacotes `case-01-busca-legislacao` e `case-02-antichaos` já trazem o texto (`case.md`), as imagens e os dados dos gráficos. Converter `case.md` em `case.mdx`, mantendo o bloco de metadados no topo.

## Componentização (regras)

- Tudo que aparece duas vezes vira componente. Ex.: o card de case é um `CaseCard` com `variant="dark" | "accent"`, não dois blocos copiados; os dois celulares do hero são o mesmo `DeviceFrame` com telas diferentes.
- Conteúdo fica fora dos componentes: cases, clientes e links vêm de `src/content/*.ts` e dos JSONs de idioma. Nenhum texto escrito direto no JSX.
- Componente de `ui/` não sabe nada do portfólio (só props); componente de `home/` e `case/` monta peças de `ui/`.
- Um componente por pasta: `CaseCard/CaseCard.tsx`, `CaseCard.module.css`, `index.ts`.
- CSS só com tokens semânticos ou de componente (`var(--color-text)`, `var(--case-card-padding)`). Nunca hex, nunca `--primitive-*` fora de `tokens.css`.
- Props tipadas, sem `any`. Variantes por prop, não por classe solta passada de fora.
- Demos interativas isoladas em `interactive/`, com versão estática para `prefers-reduced-motion`.

## Tokens

Três camadas em `src/styles/tokens.css`: primitivos (valores crus) → semânticos (papel: `--color-bg`, `--color-text-muted`, `--color-accent`, `--text-heading-lg-size`, `--motion-enter`...) → componentes (`--button-bg`, `--case-card-padding`). Componentes usam semânticos ou de componente. Já existe gancho `[data-theme='dark']` para um tema futuro.

## Tipografia

- **Archivo** (400, 500, 600) para tudo: nome, títulos, texto, rótulos. Títulos em 600 com tracking -0.03em, em caixa normal.
- **League Gothic** só dentro dos cards de case: o número de destaque (−30%, 48) e o nome do case. O Ivan não gostou dela grande fora dos cards.
- Rótulos em caixa alta: Archivo 600, 12px, tracking 0.14em.

## Paleta (base: referência do Simon Corry)

Cores extraídas do print que o Ivan escolheu. O azul é acinzentado e dessaturado, então não lembra a marca da SEFA nem a do Antichaos.

| Papel | Cor | Uso |
| --- | --- | --- |
| Página | `#F8F8F8` | Fundo geral |
| Ardósia | `#8B94A7` | Blocos de destaque e fundo das ilustrações |
| Grafite | `#2F3745` | Painéis escuros e mockups |
| Grafite profundo | `#1C2028` | Texto principal |
| Cinza quente | `#E9E6E7` | Superfícies claras dentro das ilustrações |
| Cinza médio | `#606067` | Texto secundário |
| Pêssego | `#F0D0B0` | Acento: o detalhe lúdico, estados de destaque |

Contraste: texto branco sobre a ardósia fica abaixo do mínimo AA para texto pequeno (cerca de 3:1). Sobre a ardósia, usar texto grafite profundo, ou texto branco só em títulos grandes. Pêssego sobre grafite passa com folga.

Estilo de ilustração: mockups de aparelhos em estilo flat, sem sombra realista nem brilho, com a paleta curta acima.

## Princípios de motion

- Bom gosto acima de tudo: nada de animação genérica de "site de IA".
- O motion responde ao scroll ou ao visitante. Nada se mexe sozinho o tempo todo, exceto demos curtas que mostram um produto em uso.
- A interação é o argumento, não enfeite: cada demo prova algo dito no texto.
- Respeitar `prefers-reduced-motion`: sem animação, a troca acontece sem transição e as seções fixas viram seções normais.
- Acessibilidade é parte do discurso dos cases: contraste AA, foco visível, navegação por teclado e textos alternativos em tudo.

## Ideias já definidas

- **Home:** a interface do Busca Legislação sendo usada sozinha, como um vídeo, mas feita com elementos reais da UI e dados de exemplo.
- **Timeline flutuante (case 1):** coluna fixa no desktop e barra fina no topo no celular, destacando o marco atual conforme o scroll. Os marcos são clicáveis. Dados em `dados/timeline.json`.
- **Discovery fixo (case 1):** a seção fica presa na tela até o leitor passar pelas etapas, como no portfólio atual.
- **Três modelos de home (case 1):** tela dividida e fixa, com a moldura da tela trocando de modelo e o texto de problema, o que fizemos e impacto ao lado.
- **Ctrl+F testável (case 1):** o visitante busca num conjunto de atos de exemplo, com várias páginas, e vê o salto de página e a ementa se expandindo.
- **Os quatro botões (case 2):** o mesmo botão feito de quatro jeitos se funde num botão só do Antichaos. Ilustração genérica, sem telas reais.
- **MCP simulado no VS Code (case 2):** uma janela de editor em que a IA chama as ferramentas `antichaos_*`, o código surge com componente, tokens e `datatestId`, e no fim aparece a nota de conformidade.
- **Quebra-cabeça (case 2):** peças arrastáveis que mostram as partes do design system (componentes, tokens, knowledge, skills, MCP, Storybook, Figma) e as áreas que ele conecta (UX, desenvolvimento, QA, produto). Cada peça tem uma linha curta dizendo o que resolve.
- **Medidor de legibilidade para agentes (case 2):** sobe de 40% para mais de 80%.

## Referências

- Conor O'Hollaren: cases em fases e tela dividida ao lado das interfaces.
- Dairien Boyd: o visitante alterna funcionalidades dentro do próprio aparelho.
- Natalie Almosa: componentes arrastáveis e elementos em movimento.
- Simon Pan: profundidade narrativa dos cases.
- Jessica Goldman: o case abre pelo resultado.
- Thomas Quigley: animação de scroll na primeira dobra.
- Simon Corry (favorito do Ivan, pela ilustração): mockups de aparelhos em estilo flat, sem sombra realista, sobre fundo azul-acinzentado suave, com paleta contida (azul-marinho, cinza claro e um pêssego de acento). Painel escuro com a apresentação ao lado de uma área clara com logos; uma peça de Tetris como detalhe lúdico que vira um jogo de verdade. Elegância vem da paleta curta e da ilustração simples.
- Corey Bullman (favorito do Ivan): uma história contada no scroll; cards de case com prévia em vídeo e uma linha de resultado; princípios de design no "sobre"; tom em primeira pessoa, caloroso e com humor leve.
- Aashrey Sharma, case FiscalNote (favorito do Ivan): abertura só com título, um parágrafo e uma coluna de metadados à direita (cliente, papel, time, prazo), com muito respiro; depois, o aparelho grande sobre um bloco de cor suave, com a interação rodando em vídeo curto. Um vídeo de demonstração para cada funcionalidade e uma reflexão honesta no fim.
- Aristide Benoist (o Ivan gosta do conceito, não da execução): o índice de projetos é uma faixa horizontal de fatias verticais em preto e branco; ao passar o mouse, a fatia acende; ao clicar, ela se abre num carrossel com tipografia enorme, um contador (04/30) numa régua no topo e metadados (data, tipo, papel, cliente). Conceito aproveitável: o índice de cases como faixa que se expande, e a régua como indicador de posição. Execução a evitar: tudo escuro, fotos sem contexto e navegação que esconde o conteúdo.
- Bestfolios (bestfolios.com) e Awwwards Portfolio Honors: galerias para calibrar, uma pela clareza e outra pela interação.

## Home (referência: `referencia/home.html`)

Cabeçalho (nome + CASES, SOBRE, CV, CONTATO + menu de idioma) → hero (rótulo, nome, uma frase, botão VER CASES; à direita o bloco ardósia com dois celulares flat: Busca Legislação escuro e Antichaos claro) → faixa "Já colaborei com" (FADESP · SEFA/PA, OdontoPrev, Paguru, Encibra, 2GoBank) → cases selecionados (dois cards) → sobre mim → contato.

## Página 404 (referência: `referencia/404.html`)

Tem que ser divertida. É um mini Tetris jogável.

- Texto à esquerda: "Essa página não encaixou.", uma frase dizendo que o endereço não existe e o convite para fechar as linhas, as teclas (← → mover, ↑ girar, ↓ descer) e os botões VOLTAR PARA A HOME e VER CASES. Os botões funcionam desde o início: ninguém é obrigado a jogar.
- À direita, sobre o bloco ardósia: um poço de 12 × 16 células. O número 404 já está montado com blocos grafite, com duas linhas de base em ardósia quase completas. Falta só a coluna da direita. Uma peça I pêssego começa caindo nela, com a sombra tracejada mostrando onde vai parar.
- Painel ao lado: pontos, linhas e a próxima peça (números em League Gothic, como nos cards).
- Ao fechar a primeira linha, o botão VOLTAR PARA A HOME pulsa uma vez e aparece "Boa! Agora sim, encaixou."
- A peça só começa a cair quando o visitante interage (tecla, clique ou toque). Antes disso, fica parada no topo com a sombra visível.
- No celular: deslizar para os lados move, tocar gira e deslizar para baixo desce. O poço diminui para caber na tela e o texto vem antes do jogo.
- Teclado não pode prender o foco: Tab sai do jogo normalmente, e as setas só controlam a peça quando o poço está em foco.
- Com `prefers-reduced-motion`: a peça não cai sozinha e só se move por comando.
- Componentes: `NotFoundPage`, `interactive/TetrisBoard` (lógica num hook `useTetris`, sem dependências externas), reaproveitando Button e Label.

## Regras de conteúdo

- Não usar prints reais de sistemas antigos da SEFA, para não expor o trabalho de colegas.
- Não citar nomes de servidores que aparecem nos relatórios de uso.
- Cada case abre pelo resultado, com o número principal em destaque.
- Sobre mim e contato vêm do portfólio atual (ivanjangoux.framer.ai).
