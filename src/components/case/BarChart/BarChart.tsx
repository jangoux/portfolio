import { motion, useInView } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { useLocale } from '../../../hooks/useLocale'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import { ChartTooltip } from '../ChartTooltip'
import styles from './BarChart.module.css'

export interface BarChartData {
  titulo: string
  subtitulo?: string
  fonte?: string
  nota?: string
  unidade?: string
  /** Total absoluto, para o balão mostrar "≈ 4.182 acessos". */
  total?: number
  totalRotulo?: string
  itens: {
    id: string
    nome: string
    valor: number
    destaque?: boolean
    /** O que o balão acrescenta ao número: comparação, contexto. Nunca repete o rótulo. */
    detalhe?: string
  }[]
}

/** Barras horizontais lidas de `dados/*.json`. Crescem ao entrar na tela; hover ou foco abre um balão. */
export function BarChart({ data }: { data: BarChartData }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const { locale } = useLocale()
  const nf = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
    [locale],
  )
  const nInt = useMemo(() => new Intl.NumberFormat(locale), [locale])
  const [active, setActive] = useState<string | null>(null)
  const max = Math.max(...data.itens.map((i) => i.valor))
  const unit = data.unidade ?? ''

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.head}>
        <span className={styles.title}>{data.titulo}</span>
        {data.subtitulo && <span className={styles.sub}>{data.subtitulo}</span>}
      </figcaption>

      <div ref={ref} className={styles.rows} role="list" onMouseLeave={() => setActive(null)}>
        {data.itens.map((item, i) => {
          const pct = (item.valor / max) * 100
          const abs = data.total ? Math.round((data.total * item.valor) / 100) : null
          const count = abs !== null ? `≈ ${nInt.format(abs)} ${data.totalRotulo ?? ''}`.trim() : null
          const detail = [count, item.detalhe].filter(Boolean).join('. ')
          const isActive = active === item.id
          return (
            <div
              key={item.id}
              role="listitem"
              tabIndex={0}
              aria-label={`${item.nome}: ${nf.format(item.valor)}${unit}${detail ? `, ${detail}` : ''}`}
              className={styles.row}
              data-highlight={item.destaque || undefined}
              data-dim={(active && !isActive) || undefined}
              onMouseEnter={() => setActive(item.id)}
              onFocus={() => setActive(item.id)}
              onBlur={() => setActive(null)}
            >
              <span className={styles.name}>{item.nome}</span>
              <span className={styles.track}>
                <motion.span
                  className={styles.bar}
                  style={{ '--bar-width': `${pct}%` } as React.CSSProperties}
                  initial={reduced ? false : { scaleX: 0 }}
                  animate={inView || reduced ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.9, ease: ease.enter, delay: i * 0.08 }}
                />
                <motion.span
                  className={styles.value}
                  style={{ '--value-left': `${pct}%` } as React.CSSProperties}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={inView || reduced ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: 0.3, delay: 0.5 + i * 0.08 }}
                >
                  {`${nf.format(item.valor)}${unit}`}
                </motion.span>
                {detail && (
                  <ChartTooltip open={isActive} x={pct / 2} y={0}>
                    {count && <strong>{count}</strong>}
                    {item.detalhe}
                  </ChartTooltip>
                )}
              </span>
            </div>
          )
        })}
      </div>

      {(data.fonte || data.nota) && (
        <p className={styles.foot}>{[data.nota, data.fonte && `Fonte: ${data.fonte}.`].filter(Boolean).join(' ')}</p>
      )}
    </figure>
  )
}
