import { motion, useInView } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { useLocale } from '../../../hooks/useLocale'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import { ChartTooltip } from '../ChartTooltip'
import styles from './LineChart.module.css'

export interface LineChartData {
  titulo: string
  subtitulo?: string
  fonte?: string
  unidade?: string
  series: { id: string; nome: string; destaque?: boolean; pontos: { mes: string; valor: number }[] }[]
}

const W = 640
const H = 260
const PAD = { top: 24, right: 150, bottom: 32, left: 8 }

/** Linhas lidas de `dados/*.json`. Se desenham ao entrar na tela; cada mês é focável e abre um balão. */
export function LineChart({ data }: { data: LineChartData }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const { locale } = useLocale()
  const nf = useMemo(
    () => new Intl.NumberFormat(locale, { maximumFractionDigits: 1, minimumFractionDigits: 1 }),
    [locale],
  )
  const [active, setActive] = useState<number | null>(null)
  const unit = data.unidade ?? ''

  const months = data.series[0].pontos.map((p) => p.mes)
  const max = Math.max(...data.series.flatMap((s) => s.pontos.map((p) => p.valor))) * 1.1
  const x = (i: number) => PAD.left + (i / (months.length - 1)) * (W - PAD.left - PAD.right)
  const y = (v: number) => PAD.top + (1 - v / max) * (H - PAD.top - PAD.bottom)
  const show = inView || reduced

  const variation = (pts: { valor: number }[]) => {
    const d = ((pts[pts.length - 1].valor - pts[0].valor) / pts[0].valor) * 100
    return `${d < 0 ? '−' : '+'}${Math.round(Math.abs(d))}%`
  }

  return (
    <figure className={styles.chart}>
      <figcaption className={styles.head}>
        <span className={styles.title}>{data.titulo}</span>
        {data.subtitulo && <span className={styles.sub}>{data.subtitulo}</span>}
      </figcaption>

      <div ref={ref} className={styles.plot} onMouseLeave={() => setActive(null)}>
        <svg viewBox={`0 0 ${W} ${H}`} className={styles.svg} aria-hidden="true">
          {months.map((m, i) => (
            <g key={m}>
              <line
                x1={x(i)}
                x2={x(i)}
                y1={PAD.top}
                y2={H - PAD.bottom}
                className={styles.grid}
                data-active={active === i || undefined}
              />
              <text x={x(i)} y={H - 8} className={styles.axis} textAnchor="middle">
                {m}
              </text>
            </g>
          ))}
          {data.series.map((s, si) => {
            const d = s.pontos.map((p, i) => `${i ? 'L' : 'M'}${x(i)},${y(p.valor)}`).join(' ')
            const last = s.pontos[s.pontos.length - 1]
            return (
              <g key={s.id} className={styles.series} data-highlight={s.destaque || undefined}>
                <motion.path
                  d={d}
                  className={styles.line}
                  initial={reduced ? false : { pathLength: 0 }}
                  animate={{ pathLength: show ? 1 : 0 }}
                  transition={{ duration: 0.9, ease: ease.enter, delay: si * 0.15 }}
                />
                {s.pontos.map((p, i) => (
                  <motion.circle
                    key={p.mes}
                    cx={x(i)}
                    cy={y(p.valor)}
                    r={active === i ? 6 : 4}
                    className={styles.dot}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: show ? 1 : 0 }}
                    transition={{ duration: 0.2, delay: 0.2 + si * 0.15 + i * 0.12 }}
                  />
                ))}
                <motion.text
                  x={x(s.pontos.length - 1) + 12}
                  y={y(last.valor) + 5}
                  className={styles.end}
                  initial={reduced ? false : { opacity: 0 }}
                  animate={{ opacity: show ? 1 : 0 }}
                  transition={{ duration: 0.3, delay: 0.9 + si * 0.15 }}
                >
                  {`${s.nome} ${variation(s.pontos)}`}
                </motion.text>
              </g>
            )
          })}
        </svg>

        {/* Faixas invisíveis por mês: alvo do mouse e do teclado */}
        <div
          className={styles.hits}
          style={{
            '--hits-left': `${(PAD.left / W) * 100}%`,
            '--hits-right': `${(PAD.right / W) * 100}%`,
          } as React.CSSProperties}
          role="list"
        >
          {months.map((m, i) => (
            <div
              key={m}
              role="listitem"
              tabIndex={0}
              className={styles.hit}
              aria-label={`${m}: ${data.series.map((s) => `${s.nome} ${nf.format(s.pontos[i].valor)}${unit}`).join(', ')}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
            />
          ))}
        </div>

        {active !== null && (
          <ChartTooltip
            open
            x={(x(active) / W) * 100}
            y={(Math.min(...data.series.map((s) => y(s.pontos[active].valor))) / H) * 100}
          >
            <strong>{`${months[active]} de 2026`}</strong>
            {data.series.map((s) => {
              const now = s.pontos[active].valor
              const prev = active > 0 ? s.pontos[active - 1].valor : null
              const d = prev ? Math.round(((now - prev) / prev) * 100) : null
              const delta =
                d === null
                  ? 'início da medição'
                  : d === 0
                    ? `estável em relação a ${months[active - 1].toLowerCase()}`
                    : `${d < 0 ? '\u2212' : '+'}${Math.abs(d)}% em relação a ${months[active - 1].toLowerCase()}`
              return (
                <span key={s.id} className={styles.tipRow}>
                  <span className={styles.swatch} data-highlight={s.destaque || undefined} />
                  <span>
                    {`${s.nome} ${nf.format(now)}${unit} `}
                    <span className={styles.delta}>{`· ${delta}`}</span>
                  </span>
                </span>
              )
            })}
          </ChartTooltip>
        )}
      </div>

      {data.fonte && <p className={styles.foot}>{`Fonte: ${data.fonte}.`}</p>}
    </figure>
  )
}
