import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import type { Campo, EvolucaoBusca } from './types'
import styles from './SearchRoadmap.module.css'

export interface SearchRoadmapProps {
  data: EvolucaoBusca
  /** Dica curta acima da linha do tempo. */
  hint?: string
  /** Nome da linha do tempo para leitor de tela. */
  label: string
}

/**
 * Linha do tempo horizontal da caixa de busca: Primeiro → Depois → Agora.
 * Cada marco mostra só o painel de busca daquele modelo, com números nos
 * elementos que mudaram e, ao lado, o porquê de cada mudança.
 */
export function SearchRoadmap({ data, hint, label }: SearchRoadmapProps) {
  const { etapas } = data
  const reduced = useReducedMotion()
  const [atual, setAtual] = useState(etapas.length - 1)
  const [foco, setFoco] = useState<number | null>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const etapa = etapas[atual]

  const ir = (i: number) => {
    setAtual(i)
    setFoco(null)
  }

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const passo = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    const extremo = e.key === 'Home' ? 0 : e.key === 'End' ? etapas.length - 1 : null
    if (!passo && extremo === null) return
    e.preventDefault()
    const proximo = extremo ?? (atual + passo + etapas.length) % etapas.length
    ir(proximo)
    tabs.current[proximo]?.focus()
  }

  // Quanto da linha já foi percorrido até o marco atual
  const progresso = etapas.length > 1 ? (atual / (etapas.length - 1)) * 100 : 100

  return (
    <figure className={styles.roadmap} data-wide>
      {hint && <figcaption className={styles.hint}>{hint}</figcaption>}

      <div className={styles.track} role="tablist" aria-label={label} onKeyDown={onKey}>
        <span className={styles.line} aria-hidden="true">
          <span className={styles.lineFill} style={{ width: `${progresso}%` }} />
        </span>
        {etapas.map((e, i) => (
          <button
            key={e.rotulo}
            ref={(el) => {
              tabs.current[i] = el
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={i === atual}
            aria-controls={`${baseId}-panel`}
            tabIndex={i === atual ? 0 : -1}
            className={styles.stop}
            data-state={i < atual ? 'past' : i === atual ? 'current' : 'future'}
            onClick={() => ir(i)}
          >
            <span className={styles.dot} aria-hidden="true" />
            <span className={styles.stopLabel}>{e.rotulo}</span>
            <span className={styles.stopPeriod}>{e.periodo}</span>
          </button>
        ))}
      </div>

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${atual}`} className={styles.stage}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={atual}
            className={styles.stageInner}
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: ease.enter }}
          >
            <div className={styles.mockWrap}>
              <p className={styles.stageTitle}>{etapa.titulo}</p>
              <div className={styles.panel} aria-hidden="true" lang="pt-BR">
                {etapa.linhas.map((linha, li) => (
                  <div key={li} className={styles.row}>
                    {linha.map((c, ci) => (
                      <MockField key={ci} campo={c} destacado={foco !== null && c.marca === foco + 1} />
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.why}>
              <ol className={styles.changes}>
                {etapa.mudancas.map((m, i) => (
                  <li
                    key={m.elemento}
                    className={styles.change}
                    data-active={foco === i || undefined}
                    onPointerEnter={() => setFoco(i)}
                    onPointerLeave={() => setFoco(null)}
                  >
                    <span className={styles.num} aria-hidden="true">
                      {i + 1}
                    </span>
                    <span>
                      <b className={styles.changeName}>{m.elemento}</b>
                      <span className={styles.changeWhy}>{m.porque}</span>
                    </span>
                  </li>
                ))}
              </ol>
              <p className={styles.result}>{etapa.resultado}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  )
}

/** Um elemento do painel, desenhado só com a forma: não é um formulário de verdade. */
function MockField({ campo, destacado }: { campo: Campo; destacado: boolean }) {
  return (
    <span
      className={styles.field}
      data-kind={campo.tipo}
      data-hl={destacado || undefined}
      style={{ gridColumn: `span ${campo.largura}` }}
    >
      {campo.tipo === 'check' && <span className={styles.box} />}
      {campo.texto}
      {campo.tipo === 'select' && <span className={styles.caret}>▾</span>}
      {campo.marca && <span className={styles.badge}>{campo.marca}</span>}
    </span>
  )
}
