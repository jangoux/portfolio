import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { transition } from '../../motion/presets'
import styles from './KnowledgeExplorer.module.css'

export interface KnowledgeFile {
  /** Rótulo curto da aba, ex.: "1 · CLAUDE.md". */
  label: string
  /** Caminho mostrado na barra do editor. */
  path: string
  /** O que esse arquivo resolve, em uma ou duas frases. */
  summary: string
  /** Pontos que valem destacar ao lado do arquivo. */
  points?: readonly string[]
  /** Conteúdo do arquivo (exemplo simplificado). */
  code: string
}

export interface KnowledgeExplorerProps {
  title: string
  files: readonly KnowledgeFile[]
  /** Aviso no rodapé, ex.: "Exemplos simplificados". */
  note?: string
}

/** Classe de cada linha, para um realce simples sem biblioteca. */
function lineKind(line: string) {
  const t = line.trim()
  if (/^#{1,6}\s/.test(t)) return 'heading'
  if (t.startsWith('<!--') || t.startsWith('//') || t.startsWith('-->')) return 'comment'
  if (/^[a-z_]+:/.test(t) || t === '---') return 'key'
  if (t.startsWith('|')) return 'table'
  if (t.startsWith('→') || t.startsWith('←')) return 'call'
  return undefined
}

/**
 * Caminho da IA pela knowledge: abas à esquerda, um arquivo por vez num editor à direita,
 * com o que ele resolve. Abas com setas do teclado (padrão de tablist).
 */
export function KnowledgeExplorer({ title, files, note }: KnowledgeExplorerProps) {
  const [active, setActive] = useState(0)
  const reduced = useReducedMotion()
  const base = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const file = files[active]

  const onKey = (e: KeyboardEvent) => {
    const step = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
    if (!step) return
    e.preventDefault()
    const next = (active + step + files.length) % files.length
    setActive(next)
    tabs.current[next]?.focus()
  }

  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <div className={styles.layout}>
        <div role="tablist" aria-orientation="vertical" className={styles.tabs} onKeyDown={onKey}>
          {files.map((f, i) => (
            <button
              key={f.path}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`${base}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${base}-panel`}
              tabIndex={i === active ? 0 : -1}
              className={styles.tab}
              onClick={() => setActive(i)}
            >
              <span className={styles.step}>{i + 1}</span>
              {f.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`${base}-panel`} aria-labelledby={`${base}-tab-${active}`} className={styles.panel}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              className={styles.content}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -6 }}
              transition={reduced ? { duration: 0 } : transition.ui}
            >
              <div className={styles.about}>
                <p className={styles.summary}>{file.summary}</p>
                {file.points && (
                  <ul role="list" className={styles.points}>
                    {file.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                )}
              </div>
              <div className={styles.editor}>
                <div className={styles.bar} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <b>{file.path}</b>
                </div>
                <pre className={styles.code}>
                  <code>
                    {file.code.split('\n').map((line, i) => (
                      <span key={i} className={styles.line} data-kind={lineKind(line)}>
                        {line || ' '}
                        {'\n'}
                      </span>
                    ))}
                  </code>
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
          {active < files.length - 1 && (
            <button type="button" className={styles.next} onClick={() => setActive(active + 1)}>
              Próximo: {files[active + 1].label} →
            </button>
          )}
        </div>
      </div>
      {note && <p className={styles.note}>{note}</p>}
    </figure>
  )
}
