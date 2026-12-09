import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './CaseCard.module.css'

export interface CaseCardProps {
  to: string
  /** Uma frase: o problema que o case resolveu. */
  description: string
  title: string
  /** Do que o case trata: "Discovery", "Métricas"... */
  tags: readonly string[]
  /** Nome da lista de tags para leitor de tela. */
  tagsLabel: string
  cta: string
  /** Recebe se o card está em hover/foco, para animar a ilustração. */
  illustration: (active: boolean) => ReactNode
  /** Texto alternativo da ilustração. */
  illustrationAlt: string
}

/** Card de case: ilustração no topo, resultado e nome embaixo. O card inteiro é o link. */
export function CaseCard({
  to,
  description,
  title,
  tags,
  tagsLabel,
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
        <div className={styles.heading}>
          <h3 className={styles.title}>
            <Link to={to} className={styles.link}>
              {title}
              <VisuallyHidden>{` — ${cta}`}</VisuallyHidden>
            </Link>
          </h3>
          <ul role="list" className={styles.tags} aria-label={tagsLabel}>
            {tags.map((tag) => (
              <li key={tag} className={styles.tag}>{tag}</li>
            ))}
          </ul>
        </div>
        <p className={styles.description}>{description}</p>
        <span className={styles.cta} aria-hidden="true">
          {cta}
          <span className={styles.arrow}>→</span>
        </span>
      </div>
    </article>
  )
}
