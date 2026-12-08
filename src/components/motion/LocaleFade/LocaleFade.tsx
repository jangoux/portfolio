import { useAnimate } from 'motion/react'
import { useLayoutEffect, useRef, type ReactNode } from 'react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { duration, ease, offset } from '../../../motion/presets'

export interface LocaleFadeProps {
  locale: string
  children: ReactNode
}

/**
 * Na troca de idioma o texto novo já chega pintado (useLocaleSync troca antes
 * do paint); aqui ele só entra com fade + 6px, sem remontar a árvore.
 */
export function LocaleFade({ locale, children }: LocaleFadeProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const reduced = useReducedMotion()
  const previous = useRef(locale)

  // layout effect: começa invisível antes do primeiro paint do idioma novo
  useLayoutEffect(() => {
    if (previous.current === locale) return
    previous.current = locale
    if (reduced || !scope.current) return
    void animate(
      scope.current,
      { opacity: [0, 1], transform: [`translateY(${offset.locale}px)`, 'none'] },
      { duration: duration.ui, ease: ease.standard },
    )
  }, [locale, reduced, animate, scope])

  return <div ref={scope}>{children}</div>
}
