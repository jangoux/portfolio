import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSearchDemo, type DemoStep } from './useSearchDemo'
import styles from './SearchRoadmap.module.css'

/**
 * A busca da etapa com uma demonstração por cima: quando aparece na tela, um cursor
 * falso usa a busca sozinho. O selo no canto avisa que é demonstração; no primeiro
 * toque a demo para, a busca volta ao início e fica com o visitante.
 */
export function DemoStage({
  steps,
  runKey,
  children,
  showEnd = true,
  loop,
}: {
  /** O roteiro: o que a "pessoa" da demonstração faz. */
  steps: readonly DemoStep[]
  /** Quando muda, a demonstração pode tocar de novo. */
  runKey: unknown
  /** A tela de verdade; volta ao início sempre que a demo é reiniciada. */
  children: () => ReactNode
  /** Mostra o selo do fim ("Sua vez" / "Ver de novo"). */
  showEnd?: boolean
  /** Roteiros que se revezam sem parar (cada um começa da tela limpa). Substitui `steps`. */
  loop?: readonly (readonly DemoStep[])[]
}) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [reset, setReset] = useState(0)
  const [turn, setTurn] = useState(0)
  const [pending, setPending] = useState(false)
  const current = loop ? loop[turn % loop.length] : steps
  const { state, cursor, play, stop } = useSearchDemo(stage, current, { enabled: !reduced, runKey })

  // Em loop: terminou um roteiro, espera um pouco, limpa a tela e toca o próximo
  useEffect(() => {
    if (!loop || state !== 'done') return
    const id = window.setTimeout(() => {
      setTurn((n) => n + 1)
      setReset((r) => r + 1)
      stage.current?.closest('[data-scroll-viewport]')?.scrollTo({ top: 0 })
      setPending(true)
    }, 2600)
    return () => window.clearTimeout(id)
  }, [loop, state])
  useEffect(() => {
    if (!pending) return
    const id = requestAnimationFrame(() => {
      setPending(false)
      void play()
    })
    return () => cancelAnimationFrame(id)
  }, [pending, play])

  // Pelo selo: para a demo e devolve a busca limpa
  const takeOver = () => {
    if (state !== 'playing') return
    stop('user')
    setReset((r) => r + 1)
  }
  // Tocando direto na busca: só para a demo; o toque segue para o campo tocado
  const handOver = () => {
    if (state === 'playing') stop('user')
  }
  const replay = () => {
    setReset((r) => r + 1)
    requestAnimationFrame(() => void play())
  }

  return (
    <div
      ref={stage}
      className={styles.demoStage}
      data-demo={state}
      onPointerDownCapture={(e) => {
        if (e.nativeEvent.isTrusted && !(e.target as Element).closest('[data-demo-badge]')) handOver()
      }}
      onKeyDownCapture={(e) => {
        // atalhos disparados pela própria demo (Ctrl+F) não contam como o visitante assumindo
        if (e.nativeEvent.isTrusted) handOver()
      }}
    >
      <Fragment key={reset}>{children()}</Fragment>

      {cursor && (
        <span
          className={styles.demoCursor}
          data-press={cursor.press || undefined}
          style={{ left: cursor.x, top: cursor.y }}
          aria-hidden="true"
        />
      )}

      {state === 'playing' ? (
        <button type="button" className={styles.demoBadge} data-demo-badge onClick={takeOver}>
          <span className={styles.demoDot} aria-hidden="true" />
          {t('case.searchDemo.playing')}
        </button>
      ) : (
        !reduced &&
        showEnd &&
        state !== 'idle' && (
          <span className={styles.demoBadge} data-demo-badge data-quiet>
            {state === 'user' && <span>{t('case.searchDemo.yourTurn')}</span>}
            <button type="button" className={styles.demoReplay} onClick={replay}>
              ↺ {t('case.searchDemo.replay')}
            </button>
          </span>
        )
      )}
    </div>
  )
}

