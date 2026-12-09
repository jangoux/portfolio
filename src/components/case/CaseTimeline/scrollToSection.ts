/**
 * Rola até o título e corrige no fim: imagens que carregam no caminho empurram o
 * conteúdo e o scroll suave chega no lugar errado. Reconfere até 4 vezes.
 */
export function scrollToSection(id: string, offset = 32) {
  const el = document.getElementById(id)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const targetY = () => el.getBoundingClientRect().top + window.scrollY - offset
  // Carrega já as imagens entre aqui e o destino, para o layout parar de mudar
  document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => {
    if (img.getBoundingClientRect().top < el.getBoundingClientRect().top) img.loading = 'eager'
  })
  window.scrollTo({ top: targetY(), behavior: reduced ? 'instant' : 'smooth' })

  let tries = 0
  const check = () => {
    const diff = Math.abs(el.getBoundingClientRect().top - offset)
    if (diff > 4 && tries++ < 4) {
      window.scrollTo({ top: targetY(), behavior: 'instant' })
      setTimeout(check, 150)
    }
  }
  // Confere quando a rolagem para (ou após 1,2 s, se o navegador não avisar)
  let settled = false
  const done = () => {
    if (settled) return
    settled = true
    check()
  }
  window.addEventListener('scrollend', done, { once: true })
  setTimeout(done, 1200)
  // Leva o foco junto, para teclado e leitor de tela
  el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}
