import { useId, type ReactNode } from 'react'
import { Container, type ContainerProps } from '../Container'
import { Label } from '../Label'
import styles from './Section.module.css'

export interface SectionProps {
  children: ReactNode
  /** Âncora da seção (ex.: `cases`), usada pela navegação. */
  id?: string
  /** Rótulo em caixa alta que serve de título da seção (vira um h2). */
  label?: ReactNode
  /** Conteúdo à direita do rótulo, ex.: contador "01 — 02". */
  aside?: ReactNode
  tone?: 'default' | 'surface' | 'inverse'
  spacing?: 'default' | 'compact' | 'none'
  width?: ContainerProps['width']
}

/** Bloco de página com espaçamento vertical padrão e cabeçalho opcional. */
export function Section({
  children,
  id,
  label,
  aside,
  tone = 'default',
  spacing = 'default',
  width = 'default',
}: SectionProps) {
  const headingId = useId()
  return (
    <section
      id={id}
      className={styles.section}
      data-tone={tone}
      data-spacing={spacing}
      aria-labelledby={label ? headingId : undefined}
    >
      <Container width={width}>
        {label && (
          <header className={styles.header}>
            <Label as="h2" id={headingId} tone={tone === 'inverse' ? 'inverse' : 'default'}>
              {label}
            </Label>
            {aside && <div className={styles.aside}>{aside}</div>}
          </header>
        )}
        {children}
      </Container>
    </section>
  )
}
