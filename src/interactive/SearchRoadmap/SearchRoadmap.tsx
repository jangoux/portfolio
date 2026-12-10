import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import { BuscaModelo2, BuscaModelo3, type BuscaClone } from '../BuscaClone'
import type { Campo, Etapa, EvolucaoBusca } from './types'
import { useSearchDemo, type DemoStep } from './useSearchDemo'
import styles from './SearchRoadmap.module.css'

export interface SearchRoadmapProps {
  data: EvolucaoBusca
  /** Textos e atos dos clones funcionando (modelos 2 e 3). */
  busca: BuscaClone
  /** Dica curta acima da linha do tempo. */
  hint?: string
  /** Nome da linha do tempo para leitor de tela. */
  label: string
}

/**
 * Linha do tempo horizontal da busca: Primeiro → Depois → Agora.
 * Cada marco mostra a versão daquela época funcionando (o MVP, só o painel de busca)
 * e, embaixo, o problema, o que fizemos e o impacto.
 */
export function SearchRoadmap({ data, busca, hint, label }: SearchRoadmapProps) {
  const { etapas, rotulos } = data
  const reduced = useReducedMotion()
  const [atual, setAtual] = useState(etapas.length - 1)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()
  const etapa = etapas[atual]

  const ir = (i: number) => setAtual(i)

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

      <div id={`${baseId}-panel`} role="tabpanel" aria-labelledby={`${baseId}-tab-${atual}`}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={atual}
            className={styles.stageInner}
            initial={reduced ? false : { opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -16 }}
            transition={{ duration: 0.25, ease: ease.enter }}
          >
            <div className={styles.browser}>
              <div className={styles.chrome} aria-hidden="true">
                <span />
                <span />
                <span />
                <b className={styles.chromeTitle}>{etapa.titulo}</b>
              </div>
              <DemoStage etapa={etapa} busca={busca} />
            </div>

            <dl className={styles.story}>
              <div className={styles.storyItem}>
                <dt className={styles.storyLabel}>{rotulos.problema}</dt>
                <dd className={styles.storyText}>{etapa.problema}</dd>
              </div>
              <div className={styles.storyItem}>
                <dt className={styles.storyLabel}>{rotulos.fizemos}</dt>
                <dd className={styles.storyText}>
                  <ul className={styles.bullets}>
                    {etapa.fizemos.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div className={styles.storyItem}>
                <dt className={styles.storyLabel}>{rotulos.impacto}</dt>
                <dd className={styles.storyText}>{etapa.impacto}</dd>
              </div>
              {etapa.termos && (
                <div className={styles.terms}>
                  <dt className={styles.storyLabel}>{rotulos.termos}</dt>
                  <dd className={styles.termsBody}>
                    <ul className={styles.swaps}>
                      {etapa.termos.trocas.map((t) => (
                        <li key={t.de} className={styles.swap}>
                          <del className={styles.from}>{t.de}</del>
                          <span aria-hidden="true">→</span>
                          <ins className={styles.to}>{t.para}</ins>
                        </li>
                      ))}
                    </ul>
                    <span className={styles.storyText}>{etapa.termos.porque}</span>
                  </dd>
                </div>
              )}
            </dl>
          </motion.div>
        </AnimatePresence>
      </div>
    </figure>
  )
}

/** Roteiro de cada época: o que a "pessoa" da demonstração faz. */
const ROTEIROS: Record<string, DemoStep[]> = {
  mvp: [
    { kind: 'point', target: '[data-kind="select"]' },
    { kind: 'type', target: '[data-kind="input"]', text: 'Decreto nº 4.676 – RICMS, Regulamento do ICMS' },
    { kind: 'click', target: '[data-kind="botao"]' },
  ],
  '2': [
    { kind: 'type', target: 'input[placeholder="Nº"]', text: '11.797' },
    { kind: 'type', target: 'input[placeholder="Ano"]', text: '2026' },
    { kind: 'click', target: 'button[type="submit"]' },
  ],
  '3': [
    { kind: 'click', target: 'button[aria-haspopup]' },
    { kind: 'click', target: 'button[aria-pressed]', label: 'Estadual' },
    { kind: 'wait', ms: 500 },
    { kind: 'click', target: 'button[aria-label="Lei"]' },
    { kind: 'wait', ms: 600 },
    { kind: 'click', target: 'button[data-sub]', label: 'Lei Ordinária' },
    { kind: 'click', target: 'button[type="submit"]' },
  ],
}

/**
 * A busca da etapa com uma demonstração por cima: quando aparece na tela, um cursor
 * falso usa a busca sozinho. O selo no canto avisa que é demonstração; no primeiro
 * toque a demo para, a busca volta ao início e fica com o visitante.
 */
function DemoStage({ etapa, busca }: { etapa: Etapa; busca: BuscaClone }) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const stage = useRef<HTMLDivElement>(null)
  const [reset, setReset] = useState(0)
  const steps = ROTEIROS[etapa.modelo ?? 'mvp'] ?? []
  const { state, cursor, play, stop } = useSearchDemo(stage, steps, { enabled: !reduced, runKey: etapa.modelo })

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
        if (!(e.target as Element).closest('[data-demo-badge]')) handOver()
      }}
      onKeyDownCapture={handOver}
    >
      <StageView key={reset} etapa={etapa} busca={busca} />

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

/** A versão daquela etapa: os modelos 2 e 3 funcionando; o MVP só com o painel de busca desenhado. */
function StageView({ etapa, busca }: { etapa: Etapa; busca: BuscaClone }) {
  if (etapa.modelo === '2') return <BuscaModelo2 data={busca} searchOnly />
  if (etapa.modelo === '3') return <BuscaModelo3 data={busca} searchOnly />
  return (
    <div className={styles.mvp} lang="pt-BR">
      <p className={styles.mvpTitle}>{busca.ui.titulo}</p>
      <p className={styles.mvpSubtitle}>{busca.ui.subtitulo}</p>
      <div className={styles.panel} aria-hidden="true">
        {(etapa.linhas ?? []).map((linha, li) => (
          <div key={li} className={styles.row}>
            {linha.map((c, ci) => (
              <MockField key={ci} campo={c} />
            ))}
          </div>
        ))}
      </div>
      {etapa.abas && (
        <div className={styles.outOfFocus} aria-hidden="true">
          <div className={styles.chips}>
            {etapa.abas.map((a, i) => (
              <span key={a} className={styles.chip} data-selected={i === 0 || undefined}>
                {a}
              </span>
            ))}
          </div>
          <div className={styles.ghostGrid}>
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className={styles.ghostCard} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/** Um elemento do painel do MVP, desenhado só com a forma: não é um formulário de verdade. */
function MockField({ campo }: { campo: Campo }) {
  return (
    <span className={styles.field} data-kind={campo.tipo} data-join={campo.colado || undefined} style={campo.tipo === 'botao' || campo.tipo === 'link' ? undefined : { flexGrow: campo.largura }}>
      {campo.tipo === 'check' && <span className={styles.box} />}
      {campo.texto}
      {campo.tipo === 'select' && <span className={styles.caret}>▾</span>}
    </span>
  )
}
