import type { KnowledgeFile } from '../../../../interactive/KnowledgeExplorer/KnowledgeExplorer'

/** Caminho da IA pela knowledge do Antichaos. Exemplos simplificados, a partir da documentação de arquitetura. */
export const knowledgeFiles: KnowledgeFile[] = [
  {
    label: 'CLAUDE.md e AGENTS.md',
    path: 'meu-app/AGENTS.md',
    summary:
      'A porta de entrada. Ao instalar o pacote, um bloco marcado é gravado no projeto, para Claude Code, Copilot, Cursor e Junie. Ele diz em que ordem consultar o design system e aponta para o resto, sem repetir regras.',
    points: ['Gravado na instalação', 'Substituído a cada versão', 'Índice com intervalos de linhas'],
    code: `<!-- ANTICHAOS:START -->
# Antichaos: design system da SEFA/PA

## Antes de criar qualquer tela
1. Leia node_modules/antichaos/docs/llms.txt
2. Abra o contrato do componente em docs/api/<seletor>.md
3. Na dúvida entre componentes, use a matriz de seleção
4. Se existir, chame o MCP: antichaos_find_component

## Regras que não se negociam
- Só tokens semânticos. Nunca hex, nunca primitivos.
- Todo controle de formulário com datatestId.
- Ícones só da biblioteca do Antichaos.

## Índice (abra só o trecho que precisa)
- Tokens ................ DESIGN.md, linhas 30–67
- Formulários ........... DESIGN.md, linhas 68–112
- IDs de teste .......... knowledge/testid-directive-convention.md
<!-- ANTICHAOS:END -->`,
  },
  {
    label: 'llms.txt',
    path: 'antichaos/docs/llms.txt',
    summary:
      'Um índice curto, feito para IA: o que existe e onde está. Gerado no build, nunca escrito à mão. Para quem quer tudo de uma vez, há o llms-full.txt.',
    points: ['Gerado no build', 'Uma linha por componente', 'Aponta para o contrato'],
    code: `# Antichaos

> Design system da SEFA/PA. Angular 16 + CDK.
> Antes de usar um componente, leia o contrato dele.

## Componentes (48)
- antichaos-badge: contagem ou status curto → docs/api/antichaos-badge.md
- antichaos-button: ação principal ou secundária → docs/api/antichaos-button.md
- antichaos-dae-payment: pagamento do DAE, com PIX → docs/api/antichaos-dae-payment.md
- antichaos-tag: rótulo de texto, categoria → docs/api/antichaos-tag.md
...

## Referências
- Tokens: docs/tokens-reference.md
- Regras: docs/RULES.md
- Qual documento vence: docs/DESIGN.md`,
  },
  {
    label: 'Contrato do componente',
    path: 'antichaos/docs/api/antichaos-badge.md',
    summary:
      'Tudo o que a IA precisa sobre um componente, num arquivo só: inputs e valores permitidos, teclado, quando usar e o que usar no lugar. É gerado do código e do guia do componente, então nunca fica desatualizado.',
    points: ['Gerado do código + guia', 'Também em JSON', 'Diz o que não fazer'],
    code: `# antichaos-badge

Mostra uma contagem ou um status curto ao lado de outro elemento.

## Inputs
| Input   | Tipo                                    | Padrão    |
| value   | number                                  | —         |
| variant | 'neutral' | 'info' | 'success' | 'danger' | 'neutral' |
| max     | number                                  | 99        |

## Quando usar
| Situação                       | Em vez disso, use |
| O conteúdo é texto             | antichaos-tag     |
| É um aviso para o usuário agir | antichaos-alert   |

## Combinações inválidas
- value com texto: Badge é só número.
- variant="danger" para contagem neutra.`,
  },
  {
    label: 'Knowledge',
    path: 'antichaos/knowledge/testid-directive-convention.md',
    summary:
      'O conhecimento que atravessa vários componentes. Cada arquivo diz o que é e o quanto confiar nele: uma decisão é regra, uma lacuna avisa a IA para não inventar, e uma auditoria é uma fotografia que pode estar velha.',
    points: ['decision', 'mechanism', 'constraint-gap', 'pending', 'audit', 'plan'],
    code: `---
id: testid-directive-convention
type: mechanism
status: validated
applies_to: [button, input, select, checkbox, table]
tags: [testid, qa]
updated: 2026-11-12
---

# Convenção de IDs de teste

## Regra
O ID explícito vence. É o único contrato estável com o QA.

## Quando falta
- Campo de formulário: caminho do controle
  endereco.cep → endereco-cep
- Botão: componente + rótulo → button-salvar

## Em tabelas
A linha usa a chave do registro, nunca a posição.`,
  },
  {
    label: 'Regras e desempate',
    path: 'antichaos/docs/RULES.md',
    summary:
      'Doze regras curtas, de obrigatórias a recomendadas, e um guia de qual documento vence quando dois parecem dizer coisas diferentes.',
    points: ['DS-01 a DS-12', 'MUST e SHOULD', 'Qual documento vence'],
    code: `# Regras do Antichaos

DS-01 MUST   Use só tokens semânticos.
DS-02 MUST   Prefira um componente do Antichaos a um mat-*.
DS-03 MUST   Todo controle interativo tem datatestId.
DS-04 SHOULD Use os padrões prontos antes de montar uma tela do zero.
...

# Qual documento vence (DESIGN.md)
| Decisão            | Vence                         |
| API de componente  | docs/api/<seletor>.md         |
| Valor de token     | tokens-reference.md           |
| Escolha entre dois | knowledge/selection-matrix.md |`,
  },
  {
    label: 'Atalho pelo MCP',
    path: 'Claude Code · servidor antichaos',
    summary:
      'Em vez de abrir arquivos, a IA pergunta direto ao design system. O MCP responde a partir dos mesmos arquivos da versão instalada, então não existe uma segunda verdade.',
    points: ['Roda local', 'Sem internet', 'Mesma versão do pacote'],
    code: `// Pedido: "mostrar a quantidade de pendências ao lado do menu"

→ antichaos_find_component("contagem")
← antichaos-badge

→ antichaos_get_component("antichaos-badge")
← inputs: value, variant, max
  "Se o conteúdo é texto, não é Badge: use antichaos-tag"

→ antichaos_validate_usage(<antichaos-badge variant="alert">)
← variant "alert" não existe. Use: neutral, info, success, danger

→ antichaos_suggest_tokens("16px")
← --space-md`,
  },
]
