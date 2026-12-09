import type { ComponentProps } from 'react'
import { BuscaFrame } from './BuscaFrame'
import { BuscaModelo2 } from './BuscaModelo2'
import { BuscaModelo3 } from './BuscaModelo3'

type Props = ComponentProps<typeof BuscaModelo3> & { hint?: string }

/** Clone interativo do Modelo 2 (home com formulário da PGE-PA). */
export function BuscaClone2({ hint, ...p }: Props) {
  return (
    <BuscaFrame hint={hint}>
      <BuscaModelo2 {...p} />
    </BuscaFrame>
  )
}

/** Clone interativo do Modelo 3 (resultados com tipo de ato e cards novos). */
export function BuscaClone3({ hint, ...p }: Props) {
  return (
    <BuscaFrame hint={hint}>
      <BuscaModelo3 {...p} />
    </BuscaFrame>
  )
}
