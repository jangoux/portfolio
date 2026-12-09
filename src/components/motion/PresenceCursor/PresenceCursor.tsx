import { useAnimate } from 'motion/react'
import { useEffect, useState, type RefObject } from 'react'
import { ease } from '../../../motion/presets'
import styles from './PresenceCursor.module.css'

export interface PresenceCursorProps {
  /** Nome na etiqueta, como num arquivo compartilhado. */
  name: string
  /** Recado que aparece no fim do percurso. */
  note: string
  /** Área onde o cursor anda (precisa ser `position: relative`). */
  area: RefObject<HTMLElement | null>
  /** Ponto de partida, em fração da área. */
  from?: { x: number; y: number }
  /** Alvos, na ordem do percurso. Lidos na hora de andar. */
  targets: () => HTMLElement[]
  /** Começa a andar quando vira `true`. Roda uma vez. */
  play: boolean
  /** Avisado ao chegar em cada alvo. */
  onReach: (index: number) => void
}

/**
 * Um cursor de "outra pessoa" que percorre alvos e deixa um recado.
 * Decorativo (aria-hidden): quem usa decide o que ele marca, e o estado final
 * tem que existir sem ele. Só renderize em dispositivos com mouse e sem
 * prefers-reduced-motion.
 */
export function PresenceCursor({ name, note, area, from = { x: 0.9, y: 0.3 }, targets, play, onReach }: PresenceCursorProps) {
  const [scope, animate] = useAnimate<HTMLDivElement>()
  const [noteOn, setNoteOn] = useState(false)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (!play || !scope.current || !area.current) return
    let cancelled = false
    const box = area.current.getBoundingClientRect()
    const local = (el: HTMLElement) => {
      const r = el.getBoundingClientRect()
      return { x: r.right - box.left - 4, y: r.top - box.top + r.height * 0.6 }
    }
    const run = async () => {
      const el = scope.current
      await animate(el, { x: box.width * from.x, y: box.height * from.y, opacity: 0 }, { duration: 0 })
      await animate(el, { opacity: 1 }, { duration: 0.2 })
      const list = targets()
      for (let i = 0; i < list.length; i++) {
        if (cancelled) return
        const p = local(list[i])
        await animate(el, { x: p.x, y: p.y }, { duration: 0.65, ease: ease.enter })
        if (cancelled) return
        onReach(i)
      }
      setNoteOn(true)
    }
    void run()
    return () => {
      cancelled = true
    }
    // roda uma vez por `play`; alvos e callbacks são lidos no momento
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [play])

  // Quando o visitante mexe o próprio mouse na área, o cursor de "visita" sai de cena
  useEffect(() => {
    const a = area.current
    if (!noteOn || !a) return
    const leave = () => setGone(true)
    const t = window.setTimeout(() => a.addEventListener('pointermove', leave, { once: true }), 1200)
    return () => {
      window.clearTimeout(t)
      a.removeEventListener('pointermove', leave)
    }
  }, [noteOn, area])

  return (
    <div ref={scope} className={styles.cursor} data-gone={gone || undefined} aria-hidden="true">
      <svg className={styles.arrow} width="18" height="22" viewBox="0 0 18 22">
        <path d="M1 1 L1 18 L6 13.5 L9.5 21 L12.5 19.6 L9 12.3 L16 12.3 Z" />
      </svg>
      {/* O recado sai da própria etiqueta, como o chat de cursor do Figma */}
      <span className={styles.tag} data-open={noteOn || undefined}>
        <span className={styles.name}>{name}</span>
        <span className={styles.note}>{note}</span>
      </span>
    </div>
  )
}
