export type CampoTipo = 'input' | 'select' | 'botao' | 'link' | 'check' | 'rotulo' | 'nota' | 'recolhido' | 'vazio'

export interface Campo {
  texto: string
  tipo: CampoTipo
  /** Quanto o campo cresce na linha (botões e links ignoram: ficam do tamanho do texto). */
  largura: number
  /** Colado no campo anterior, sem vão e sem cantos arredondados entre os dois. */
  colado?: boolean
}

export interface Etapa {
  rotulo: string
  periodo: string
  titulo: string
  /** Qual versão mostrar: o painel do MVP desenhado, ou os clones funcionando dos modelos 2 e 3. */
  modelo: 'mvp' | '2' | '3'
  /** Só no MVP: o painel de busca, desenhado. */
  linhas?: Campo[][]
  /** Só no MVP: as abas embaixo da busca (a primeira selecionada). */
  abas?: string[]
  problema: string
  /** Tópicos curtos do que mudou. */
  fizemos: string[]
  impacto: string
  /** Trocas de palavras na interface e o porquê. */
  termos?: { porque: string; trocas: { de: string; para: string }[] }
}

export interface EvolucaoBusca {
  etapas: Etapa[]
  rotulos: { problema: string; fizemos: string; impacto: string; termos: string }
}
