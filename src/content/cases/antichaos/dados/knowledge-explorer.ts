import type { KnowledgeStop } from '../../../../interactive/KnowledgeExplorer/KnowledgeExplorer'

/** Paradas da knowledge do Antichaos, com exemplos, a partir da documentação de arquitetura. */
export const knowledgeStops: KnowledgeStop[] = [
  {
    label: 'CLAUDE.md e AGENTS.md',
    summary: 'A porta de entrada, gravada no projeto quando o pacote é instalado. Serve para Claude Code, Copilot, Cursor e Junie.',
    examples: [
      'Ordem: índice, depois o contrato, depois a knowledge. Só então o código.',
      'Use inject() em vez de construtor.',
      'Ícones só da biblioteca do Antichaos.',
      'Formulários? DESIGN.md, linhas 68 a 112.',
    ],
  },
  {
    label: 'llms.txt',
    summary: 'O índice do design system, feito para IA. Uma linha por componente, com o link para o contrato.',
    examples: [
      'antichaos-badge: contagem ou status curto',
      'antichaos-tag: rótulo de texto ou categoria',
      'antichaos-dae-payment: pagamento do DAE, com PIX',
    ],
  },
  {
    label: 'Contrato do componente',
    summary: 'Tudo sobre um componente num lugar só, gerado do código. Nunca fica desatualizado.',
    examples: [
      'Badge aceita só número, de 0 a 99+.',
      'Se o conteúdo é texto, não é Badge: use Tag.',
      'Variantes: neutral, info, success, danger.',
    ],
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
  },
  {
    label: 'Regras e desempate',
    summary: 'Doze regras curtas e um guia de qual documento vence quando dois parecem dizer coisas diferentes.',
    examples: [
      'Obrigatório: prefira o Antichaos a um componente do Material.',
      'Recomendado: comece pelos padrões prontos.',
      'API de componente? Vence o contrato.',
    ],
  },
  {
    label: 'MCP',
    summary: 'A IA traduz o pedido numa ferramenta do MCP. O MCP não guarda cópia própria: busca a resposta nos arquivos da versão instalada e devolve só o que interessa.',
    flowLabels: ['Pedido', 'Ferramenta', 'Onde o MCP lê', 'Resposta'],
    flows: [
      ['"Preciso mostrar uma contagem"', 'antichaos_find_component', 'Contratos dos componentes', 'antichaos-badge'],
      ['<antichaos-badge variant="alert">', 'antichaos_validate_usage', 'Contrato do badge', '"alert" não existe: use danger'],
      ['padding: 16px', 'antichaos_suggest_tokens', 'Referência de tokens', '--space-md'],
      ['"Este projeto segue o DS?"', 'antichaos_audit', 'Regras e knowledge', 'Nota de aderência e correções'],
    ],
  },
]
