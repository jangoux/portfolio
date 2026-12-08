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

/** Peça da frente do case 2: a IA consultando o design system via MCP no editor. */
export const editorMock = {
  file: 'cadastro.component.html',
  tool: 'antichaos_get_component("button")',
  code: [
    ['<', 'ac-button'],
    ['  variant=', '"primary"'],
    ['  datatestId=', '"btn-salvar"', '>'],
    ['  Salvar'],
    ['</', 'ac-button', '>'],
  ],
  check: '✓ conforme ao design system',
} as const
