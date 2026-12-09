export type CampoTipo = 'input' | 'select' | 'botao' | 'link' | 'check' | 'rotulo' | 'nota' | 'recolhido' | 'vazio'

export interface Campo {
  texto: string
  tipo: CampoTipo
  /** Colunas que o campo ocupa, numa grade de 8. */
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
  problema: string
  fizemos: string
  impacto: string
}

export interface EvolucaoBusca {
  etapas: Etapa[]
  rotulos: { problema: string; fizemos: string; impacto: string }
}
