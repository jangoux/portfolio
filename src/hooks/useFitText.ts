import { useLayoutEffect, useRef } from 'react'

/**
 * Ajusta o font-size de `target` para que `content` (inline) ocupe a largura
 * inteira de `target`. Mede a 100px e faz regra de três; refaz ao redimensionar
 * e quando as fontes terminam de carregar.
 */
export function useFitText<T extends HTMLElement, C extends HTMLElement>() {
  const target = useRef<T>(null)
  const content = useRef<C>(null)

  useLayoutEffect(() => {
    const el = target.current
    const inner = content.current
    if (!el || !inner) return
    const fit = () => {
      el.style.fontSize = '100px'
      const natural = inner.getBoundingClientRect().width
      if (natural > 0) el.style.fontSize = `${(100 * el.clientWidth) / natural}px`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    void document.fonts?.ready.then(fit)
    return () => ro.disconnect()
  }, [])

  return { target, content }
}
