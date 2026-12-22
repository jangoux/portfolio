import type { ReasoningStep } from '../../../../interactive/KnowledgeExplorer/KnowledgeExplorer'

/**
 * Raciocínio da IA pela knowledge do Antichaos, a partir do exemplo ponta a ponta
 * da documentação de arquitetura. Pensamentos simplificados.
 */
export const knowledgeSteps: ReasoningStep[] = [
  {
    where: 'CLAUDE.md',
    thought: 'Cheguei no projeto. Opa, tem um bloco do Antichaos aqui: antes de criar qualquer tela, eu tenho que consultar o design system. E ele me diz por onde começar.',
    found: ['a ordem de consulta', 'as regras que não se negociam', 'um índice com as linhas de cada assunto'],
    next: 'Vai para o índice do design system, o llms.txt.',
  },
  {
    where: 'llms.txt',
    thought: 'Preciso mostrar uma contagem. Olhando a lista dos 48 componentes… antichaos-badge: "contagem ou status curto". Parece ser esse.',
    found: ['uma linha por componente', 'o link para o contrato de cada um'],
    next: 'Abre o contrato do badge, para ter certeza.',
  },
  {
    where: 'Contrato do badge',
    thought: 'Ele aceita só número, e tem um aviso: se o conteúdo for texto, não é badge, é tag. No meu caso é número. Então é badge mesmo.',
    found: ['as entradas e os valores permitidos', 'quando usar e o que usar no lugar', 'as combinações inválidas'],
    next: 'Antes de escrever, olha a knowledge: tem alguma regra que vale para todos os componentes?',
  },
  {
    where: 'knowledge/',
    thought: 'Tem a convenção de IDs de teste, marcada como validada: o badge no menu precisa de um. E tem uma lacuna marcada como pendente. Essa eu não invento, deixo anotado para o time.',
    found: ['decisões, que são regra', 'mecanismos validados', 'lacunas, para não inventar'],
    next: 'Escreve o código e pede para o MCP conferir.',
  },
  {
    where: 'MCP antichaos',
    thought: 'Usei variant="alert" e o MCP respondeu que isso não existe: as opções são neutral, info, success e danger. Corrigi. Pronto, dentro do padrão.',
    found: ['validação do uso', 'sugestão de token no lugar de valor escrito à mão'],
  },
]
