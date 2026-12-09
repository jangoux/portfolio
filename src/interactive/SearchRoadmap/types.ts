export type CampoTipo = 'input' | 'select' | 'botao' | 'link' | 'check' | 'rotulo' | 'nota' | 'recolhido' | 'vazio'

export interface Campo {
  texto: string
  tipo: CampoTipo
  /** Colunas que o campo ocupa, numa grade de 8. */
  largura: number
  /** Número da mudança explicada ao lado. */
  marca?: number
}

export interface Etapa {
  rotulo: string
  periodo: string
  titulo: string
  linhas: Campo[][]
  mudancas: { elemento: string; porque: string }[]
  resultado: string
}

export interface EvolucaoBusca {
  etapas: Etapa[]
}
