import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Com HashRouter, a âncora vem depois da rota: #/pt-BR#cases.
 * Rola até a seção (ou ao topo quando a página muda) e move o foco para ela.
 */
export function useScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0)
      return
    }
    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (!target) return
    target.scrollIntoView({ block: 'start' })
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [pathname, hash])
}
