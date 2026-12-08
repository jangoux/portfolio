import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './CaseCard.module.css'

export interface CaseCardProps {
  to: string
  variant: 'dark' | 'accent'
  /** "01 · SEFA/PA" */
  kicker: string
  /** "2024 — hoje" */
  period: string
  /** Número de destaque já formatado: "−30%". */
  highlight: string
  /** Frase que explica o número. */
  description: string
  title: string
  cta: string
  /** Recebe se o card está em hover/foco, para animar a ilustração. */
  illustration: (active: boolean) => ReactNode
  /** Texto alternativo da ilustração. */
  illustrationAlt: string
}

/** Card de case: ilustração no topo, resultado e nome embaixo. O card inteiro é o link. */
export function CaseCard({
  to,
  variant,
  kicker,
  period,
  highlight,
  description,
  title,
  cta,
  illustration,
  illustrationAlt,
}: CaseCardProps) {
  const [active, setActive] = useState(false)
  const on = () => setActive(true)
  const off = () => setActive(false)

  return (
    <article
      className={styles.card}
      data-variant={variant}
      data-active={active || undefined}
      onPointerEnter={on}
      onPointerLeave={off}
      onFocus={on}
      onBlur={off}
    >
      <div className={styles.visual} role="img" aria-label={illustrationAlt}>
        {illustration(active)}
      </div>

      <div className={styles.content}>
        <div className={styles.meta}>
          <span>{kicker}</span>
          <span>{period}</span>
        </div>
        <p className={styles.result}>
          <span className={styles.number}>{highlight}</span>
          <span className={styles.description}>{description}</span>
        </p>
        <h3 className={styles.title}>
          <Link to={to} className={styles.link}>
            {title}
            <VisuallyHidden>{` — ${cta}`}</VisuallyHidden>
          </Link>
        </h3>
        <span className={styles.cta} aria-hidden="true">
          {cta}
          <span className={styles.arrow}>→</span>
        </span>
      </div>
    </article>
  )
}
