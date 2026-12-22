/**
 * Se o elemento está dentro de uma janela recortada ([data-scroll-viewport]), rola só a janela
 * até ele (centralizado). Fora dela não faz nada, para não mexer no scroll da página.
 */
export function scrollIntoViewport(el: Element | null | undefined) {
  const viewport = el?.closest('[data-scroll-viewport]')
  if (!el || !viewport) return
  const e = el.getBoundingClientRect()
  const v = viewport.getBoundingClientRect()
  viewport.scrollTo({ top: viewport.scrollTop + e.top - v.top - v.height / 2 + e.height / 2, behavior: 'smooth' })
}
