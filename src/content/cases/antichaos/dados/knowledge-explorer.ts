import type { KnowledgeStop } from '../../../../interactive/KnowledgeExplorer/KnowledgeExplorer'

/** Paradas da knowledge do Antichaos, com exemplos, a partir da documentação de arquitetura. */
export const knowledgeStops: KnowledgeStop[] = [
  {
    label: 'CLAUDE.md e AGENTS.md',
    summary: 'A porta de entrada, gravada no projeto quando o pacote é instalado. Serve para Claude Code, Copilot, Cursor e Junie.',
    examples: [
      'Antes de criar uma tela, consulte o design system.',
      'Só tokens semânticos. Nunca cor ou medida escrita à mão.',
      'Todo controle de formulário tem ID de teste.',
      'Tokens estão no DESIGN.md, linhas 30 a 67.',
    ],
    next: 'Para saber o que existe, vai para',
  },
  {
    label: 'llms.txt',
    summary: 'O índice do design system, feito para IA. Uma linha por componente, com o link para o contrato.',
    examples: [
      'antichaos-badge: contagem ou status curto',
      'antichaos-tag: rótulo de texto ou categoria',
      'antichaos-dae-payment: pagamento do DAE, com PIX',
    ],
    next: 'Escolhido o componente, abre o',
  },
  {
    label: 'Contrato do componente',
    summary: 'Tudo sobre um componente num lugar só, gerado do código. Nunca fica desatualizado.',
    examples: [
      'Badge aceita só número, de 0 a 99+.',
      'Se o conteúdo é texto, não é Badge: use Tag.',
      'Variantes: neutral, info, success, danger.',
    ],
    next: 'Para o que vale para todos os componentes, vai para a',
  },
  {
    label: 'Knowledge',
    summary: 'O conhecimento que atravessa vários componentes. Cada arquivo diz o tipo e o quanto confiar nele.',
    examples: [
      'Decisão: qual componente usar quando dois parecem servir.',
      'Mecanismo: como o ID de teste é gerado quando falta.',
      'Lacuna: ainda não decidido. A IA não deve inventar.',
      'Auditoria: fotografia datada, pode estar velha.',
    ],
    next: 'Se duas fontes discordam, consulta as',
  },
  {
    label: 'Regras e desempate',
    summary: 'Doze regras curtas e um guia de qual documento vence quando dois parecem dizer coisas diferentes.',
    examples: [
      'Obrigatório: prefira o Antichaos a um componente do Material.',
      'Recomendado: comece pelos padrões prontos.',
      'API de componente? Vence o contrato.',
    ],
    next: 'Para conferir o que escreveu, usa o',
  },
  {
    label: 'MCP',
    summary: 'Em vez de abrir arquivos, a IA pergunta direto ao design system. As respostas vêm dos mesmos arquivos da versão instalada.',
    examples: [
      '"Preciso mostrar uma contagem" → antichaos-badge',
      'variant="alert" não existe. Use: neutral, info, success, danger.',
      '16px → --space-md',
    ],
  },
]
