import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { BuscaMock, MockAto } from '../SearchModels'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import styles from './ShortcutsDemo.module.css'

export interface ShortcutsDemoProps {
  data: BuscaMock
}

/**
 * Home com destaques e favoritos: o visitante clica na estrela de um ato e ele
 * aparece em "Meus favoritos", a um clique, sem passar pela busca.
 */
export function ShortcutsDemo({ data }: ShortcutsDemoProps) {
  const { ui, atos } = data
  const reduced = useReducedMotion()
  const byId = new Map(atos.map((a) => [a.id, a]))
  const destaques = data.destaques.map((id) => byId.get(id)).filter((a): a is MockAto => !!a)
  const outros = atos.filter((a) => !data.destaques.includes(a.id)).slice(0, 3)
  const [favs, setFavs] = useState<string[]>([])
  const toggle = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [...f, id]))

  const Card = ({ a, tone }: { a: MockAto; tone: 'highlight' | 'plain' }) => {
    const on = favs.includes(a.id)
    return (
      <li className={styles.card} data-tone={tone}>
        <span className={styles.title}>
          {a.tipo} nº {a.numero}/{a.ano}
        </span>
        <span className={styles.text}>{a.ementa}</span>
        <button
          type="button"
          className={styles.star}
          aria-pressed={on}
          aria-label={`${on ? ui.desfavoritar : ui.favoritar}: ${a.tipo} ${a.numero}/${a.ano}`}
          onClick={() => toggle(a.id)}
        >
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={on && !reduced ? { scale: [1, 1.5, 1], rotate: [0, 20, 0] } : { scale: 1 }}
            transition={{ duration: 0.35 }}
          >
            {on ? '★' : '☆'}
          </motion.span>
        </button>
      </li>
    )
  }

  return (
    <section className={styles.root} data-wide aria-label={ui.destaques}>
      <div className={styles.browser}>
        <div className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.screen}>
          <h4 className={styles.heading}>{ui.destaques}</h4>
          <ul role="list" className={styles.row}>
            {destaques.map((a) => (
              <Card key={a.id} a={a} tone="highlight" />
            ))}
          </ul>

          <h4 className={styles.heading}>{ui.favoritos}</h4>
          <ul role="list" className={styles.favs} aria-live="polite">
            <AnimatePresence initial={false}>
              {favs.length === 0 && (
                <motion.li key="empty" className={styles.empty} exit={{ opacity: 0 }}>
                  {ui.favoritosVazio}
                </motion.li>
              )}
              {favs.map((id) => {
                const a = byId.get(id)
                if (!a) return null
                return (
                  <motion.li
                    key={id}
                    layout={!reduced}
                    className={styles.chip}
                    initial={reduced ? false : { opacity: 0, scale: 0.6, y: -10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.6 }}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  >
                    ★ {a.tipo} {a.numero}/{a.ano}
                  </motion.li>
                )
              })}
            </AnimatePresence>
          </ul>

          <ul role="list" className={styles.row}>
            {outros.map((a) => (
              <Card key={a.id} a={a} tone="plain" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
