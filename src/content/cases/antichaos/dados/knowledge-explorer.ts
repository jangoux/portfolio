import type { KnowledgeFile } from '../../../../interactive/KnowledgeExplorer/KnowledgeExplorer'

/** Caminho da IA pela knowledge do Antichaos, a partir da documentação de arquitetura. */
export const knowledgeFiles: KnowledgeFile[] = [
  {
    label: 'CLAUDE.md e AGENTS.md',
    path: 'CLAUDE.md · AGENTS.md',
    summary: 'A porta de entrada. Ao instalar o pacote, um bloco é gravado no projeto, para Claude Code, Copilot, Cursor e Junie. Ele diz por onde começar e aponta para o resto, sem repetir regras.',
    inside: [
      { title: 'Ordem de consulta', text: 'O que olhar antes de criar qualquer tela.' },
      { title: 'Regras inegociáveis', text: 'Tokens, ícones e IDs de teste.' },
      { title: 'Índice por trecho', text: 'A IA abre só as linhas de que precisa.' },
    ],
  },
  {
    label: 'llms.txt',
    path: 'llms.txt',
    summary: 'Um índice curto, feito para IA: o que existe e onde está. É gerado no build, nunca escrito à mão.',
    inside: [
      { title: '48 componentes', text: 'Uma linha cada, com o link para o contrato.' },
      { title: 'Referências', text: 'Tokens, regras e qual documento vence.' },
      { title: 'Versão completa', text: 'Tudo num arquivo só, para quem quer ler de uma vez.' },
    ],
  },
  {
    label: 'Contrato do componente',
    path: 'docs/api/<componente>',
    summary: 'Tudo o que a IA precisa sobre um componente, num lugar só. É gerado a partir do código e do guia, então nunca fica desatualizado.',
    inside: [
      { title: 'Entradas e valores', text: 'O que o componente aceita, e só isso.' },
      { title: 'Quando usar', text: 'E o que usar no lugar, quando não é ele.' },
      { title: 'Combinações inválidas', text: 'O que não fazer, escrito de forma explícita.' },
      { title: 'Teclado', text: 'Cada tecla e o que ela faz.' },
    ],
  },
  {
    label: 'Knowledge',
    path: 'knowledge/',
    summary: 'O conhecimento que atravessa vários componentes. Cada arquivo diz o que é e o quanto confiar nele.',
    inside: [
      { title: 'Decisões', text: 'Regras a seguir, como a escolha entre componentes parecidos.' },
      { title: 'Mecanismos', text: 'Como algo funciona por dentro, como os IDs de teste.' },
      { title: 'Lacunas', text: 'Avisos para a IA não inventar o que ainda não foi decidido.' },
      { title: 'Auditorias', text: 'Fotografias datadas, que podem estar velhas.' },
    ],
  },
  {
    label: 'Regras e desempate',
    path: 'RULES.md · DESIGN.md',
    summary: 'Doze regras curtas e um guia de qual documento vence quando dois parecem dizer coisas diferentes.',
    inside: [
      { title: '12 regras', text: 'Das obrigatórias às recomendadas.' },
      { title: 'Desempate', text: 'Para cada tipo de decisão, qual fonte manda.' },
    ],
  },
  {
    label: 'Atalho pelo MCP',
    path: 'servidor MCP antichaos',
    summary: 'Em vez de abrir arquivos, a IA pergunta direto ao design system. As respostas vêm dos mesmos arquivos da versão instalada, então não existe uma segunda verdade.',
    inside: [
      { title: 'Achar o componente', text: 'A partir da necessidade, como "mostrar uma contagem".' },
      { title: 'Validar o uso', text: 'Confere se o que a IA escreveu existe.' },
      { title: 'Sugerir token', text: 'Troca valores escritos à mão pelo token certo.' },
    ],
  },
]
