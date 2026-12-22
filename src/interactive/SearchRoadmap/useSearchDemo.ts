import { useEffect, useRef, useState, type RefObject } from 'react'

/** Um passo da demonstração: o cursor vai até um elemento e faz algo com ele.
 *  `label`, quando houver, escolhe entre os elementos do seletor o que tem esse texto. */
export type DemoStep =
  | { kind: 'type'; target: string; text: string; label?: string }
  | { kind: 'click'; target: string; label?: string }
  | { kind: 'point'; target: string; label?: string }
  /** Preenche de uma vez (select, data). */
  | { kind: 'fill'; target: string; value: string; label?: string }
  /** Atalho de teclado (ex.: Ctrl+F) disparado no elemento alvo. */
  | { kind: 'key'; target: string; key: string; ctrl?: boolean; label?: string }
  | { kind: 'wait'; ms: number }

export type DemoState = 'idle' | 'playing' | 'done' | 'user'

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Escreve num input controlado pelo React (o setter nativo + evento input). */
function setValue(el: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')?.set
  setter?.call(el, value)
  el.dispatchEvent(new Event('input', { bubbles: true }))
}

/** Escolhe a opção de um select controlado pelo React. */
function setSelect(el: HTMLSelectElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value')?.set
  setter?.call(el, value)
  el.dispatchEvent(new Event('change', { bubbles: true }))
}

/**
 * Roda um roteiro curto na busca de verdade, como se fosse alguém usando:
 * move um cursor falso, digita letra a letra e clica. Para no primeiro toque do visitante.
 */
export function useSearchDemo(
  stage: RefObject<HTMLElement | null>,
  steps: readonly DemoStep[],
  { enabled, runKey }: { enabled: boolean; runKey: unknown },
) {
  const [state, setState] = useState<DemoState>('idle')
  const [cursor, setCursor] = useState<{ x: number; y: number; press: boolean } | null>(null)
  const token = useRef(0)

  const stop = (to: DemoState) => {
    token.current++
    stage.current?.querySelectorAll('[data-demo-focus]').forEach((el) => el.removeAttribute('data-demo-focus'))
    setCursor(null)
    setState(to)
  }

  const play = async () => {
    const root = stage.current
    if (!root) return
    const my = ++token.current
    const alive = () => token.current === my
    setState('playing')
    await sleep(500)

    const moveTo = async (el: Element) => {
      const r = el.getBoundingClientRect()
      const box = root.getBoundingClientRect()
      setCursor({ x: r.left - box.left + Math.min(r.width / 2, 60), y: r.top - box.top + r.height / 2, press: false })
      await sleep(650)
    }

    for (const step of steps) {
      if (!alive()) return
      if (step.kind === 'wait') {
        await sleep(step.ms)
        continue
      }
      const all = [...root.querySelectorAll(step.target)]
      const el = step.label
        ? (all.find((e) => e.textContent?.trim() === step.label) ?? all.find((e) => e.textContent?.trim().startsWith(step.label!)))
        : all[0]
      if (!el) continue
      await moveTo(el)
      if (!alive()) return
      el.setAttribute('data-demo-focus', '')
      if (step.kind === 'type') {
        const isInput = el instanceof HTMLInputElement
        for (let i = 1; i <= step.text.length; i++) {
          if (!alive()) return
          const part = step.text.slice(0, i)
          if (isInput) setValue(el, part)
          else el.textContent = part
          await sleep(90)
        }
        await sleep(250)
      } else if (step.kind === 'click') {
        setCursor((c) => c && { ...c, press: true })
        await sleep(150)
        if (!alive()) return
        ;(el as HTMLElement).click()
        setCursor((c) => c && { ...c, press: false })
        await sleep(500)
      } else if (step.kind === 'fill') {
        if (el instanceof HTMLSelectElement) setSelect(el, step.value)
        else if (el instanceof HTMLInputElement) setValue(el, step.value)
        await sleep(450)
      } else if (step.kind === 'key') {
        el.dispatchEvent(new KeyboardEvent('keydown', { key: step.key, ctrlKey: step.ctrl, bubbles: true }))
        await sleep(500)
      } else {
        await sleep(400)
      }
      el.removeAttribute('data-demo-focus')
    }
    if (alive()) {
      setCursor(null)
      setState('done')
    }
  }
  // o efeito abaixo chama sempre a versão mais nova, sem reiniciar a cada render
  const playRef = useRef(play)
  useEffect(() => {
    playRef.current = play
  })

  // Toca quando a etapa aparece na tela (uma vez por etapa)
  useEffect(() => {
    const root = stage.current
    if (!enabled || !root) return
    let started = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true
          void playRef.current()
        }
      },
      { threshold: 0.35 },
    )
    io.observe(root)
    const tk = token
    return () => {
      io.disconnect()
      tk.current++
    }
  }, [enabled, runKey, stage])

  return { state, cursor, play, stop }
}
