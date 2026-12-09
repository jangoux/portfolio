import { useId } from 'react'
import { Container } from '../../ui/Container'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './ContactCard.module.css'

export interface ContactLink {
  key: string
  label: string
  href: string
  external?: boolean
  /** Email em destaque claro; o resto em grafite. */
  primary?: boolean
}

export interface ContactCardProps {
  id: string
  title: string
  links: readonly ContactLink[]
  /** Aviso para leitor de tela em links que abrem nova aba. */
  newTabLabel: string
}

/** Pílula escura de contato: uma frase e os botões. */
export function ContactCard({ id, title, links, newTabLabel }: ContactCardProps) {
  const headingId = useId()
  return (
    <Container>
      <section id={id} className={styles.wrap} aria-labelledby={headingId}>
        <div className={styles.card}>
          <h2 id={headingId} className={styles.title}>
            {title}
          </h2>
          <ul role="list" className={styles.links}>
            {links.map((l) => (
              <li key={l.key}>
                <a
                  className={styles.button}
                  data-primary={l.primary || undefined}
                  href={l.href}
                  {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  {l.label}
                  {l.primary && (
                    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M22 2 2 10.5l7.5 3L12 21l10-19Z" />
                    </svg>
                  )}
                  {l.external && <VisuallyHidden> {newTabLabel}</VisuallyHidden>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Container>
  )
}
