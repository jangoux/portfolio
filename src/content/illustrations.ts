/**
 * Dados de exemplo das ilustrações. São a interface dos próprios produtos, que só
 * existem em português, por isso não passam pelos JSONs de idioma. Decorativos
 * (aria-hidden): quem descreve a imagem é o texto alternativo de cada uso.
 * Sem prints reais e sem nomes de servidores.
 */
export const searchMock = {
  title: 'Busca Legislação',
  subtitle: 'O portal de buscas a atos normativos da SEFA/PA',
  fields: ['Categoria', 'Nº', 'Ano', 'Ementa'],
  submit: 'Buscar',
  tabs: ['Atos em Destaque', 'Categorias', 'Outros Sites'],
  activeTab: 1,
  categories: ['Constituição', 'Lei', 'Resolução', 'Decreto', 'Portaria', 'Edital'],
} as const

/** Peça da frente do case 1: o Ctrl+F do próprio site, com as ocorrências destacadas. */
export const findMock = {
  query: 'Estadual',
  count: '1 de 10',
  scopeLabel: 'Buscar em:',
  scopes: ['Epígrafe', 'Ementa'],
  results: [
    { title: 'Decreto nº 5.122/2025', before: 'Divulga os feriados nacionais e ', hit: 'estadual', after: ' e os pontos facultativos.' },
    { title: 'Decreto nº 4.464/2025', before: 'No âmbito do Poder Executivo ', hit: 'Estadual', after: '.' },
  ],
} as const

export const designSystemMock = {
  title: 'Antichaos',
  nav: ['Button', 'Input', 'Toggle', 'Checkbox', 'Card', 'Tokens'],
  activeNav: 0,
  heading: 'Button',
  variants: ['Primary', 'Secondary', 'Ghost'],
} as const

/** Case 2: o editor com a IA consultando o design system pelo servidor MCP. */
export const editorMock = {
  file: 'cadastro.component.html',
  code: [
    ['<', 'ac-button'],
    ['  variant=', '"primary"'],
    ['  datatestId=', '"btn-salvar"', '>'],
    ['  Salvar'],
    ['</', 'ac-button', '>'],
  ],
  chatTitle: 'MCP · antichaos',
  prompt: 'Crie o botão de salvar do cadastro',
  calls: [
    { tool: 'antichaos_search_components', arg: '"salvar"' },
    { tool: 'antichaos_get_component', arg: '"button"' },
    { tool: 'antichaos_get_tokens', arg: '"color.action"' },
  ],
} as const

/** Peça da frente do case 2: o componente que saiu, com a nota de conformidade. */
export const complianceMock = {
  label: 'ac-button · primary',
  button: 'Salvar',
  checks: ['Componente do design system', 'Tokens de cor', 'datatestId'],
  status: '✓ conforme',
} as const

/** Terceira peça do case 2: o QA usando o datatestId que saiu do design system. */
export const testMock = {
  file: 'QA · cadastro.spec.ts',
  lines: ["getByTestId('btn-salvar')", '  .click()', "expect(toast).toBeVisible()"],
  status: '✓ 12 testes passaram',
} as const

/** Terceira peça do case 1: o título do gráfico de volta ao site antigo (dados reais em dados/*.json). */
export const trendMock = {
  title: 'Volta ao site antigo · servidores',
  delta: '\u221230%',
} as const

/** Discovery: o que os usuários diziam (citações do case 1, sem nomes). */
export const notesMock = {
  label: 'Discovery',
  notes: ['“Não conseguimos encontrar.”', '“Não sabemos usar a busca.”', '“Queria que fosse igual ao ChatGPT.”'],
} as const

/** Análise de uso: mapa de calor da home. */
export const heatmapMock = {
  label: 'Mapa de calor · home',
} as const

/** Arquitetura de informação em três níveis, como no discovery do case 1. */
export const sitemapMock = {
  label: 'Arquitetura de informação',
  root: 'Atos',
  branches: [
    { name: 'Federal', leaves: ['Lei', 'Resolução'] },
    { name: 'Estadual', leaves: ['Decreto', 'Portaria'] },
    { name: 'CGIBS', leaves: ['Ato'] },
  ],
} as const
