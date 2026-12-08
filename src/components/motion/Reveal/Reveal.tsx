import { motion } from 'motion/react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin, offset, transition } from '../../../motion/presets'

type Tag = 'div' | 'section' | 'article' | 'li' | 'figure'

export interface RevealProps {
  children: ReactNode
  as?: Tag
  /** Segundos antes de começar (para escalonar irmãos). */
  delay?: number
  className?: string
  id?: string
}

/** Entrada de seção: opacidade 0→1 e 16px de subida, uma vez, quando entra na tela. */
export function Reveal({ children, as = 'div', delay = 0, className, id }: RevealProps) {
  const reduced = useReducedMotion()
  const Component = motion[as]
  if (reduced) {
    const Plain = as
    return <Plain className={className} id={id}>{children}</Plain>
  }
  return (
    <Component
      className={className}
      id={id}
      initial={{ opacity: 0, y: offset.reveal }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: inViewMargin }}
      transition={{ ...transition.reveal, delay }}
    >
      {children}
    </Component>
  )
}
