import { useId } from 'react'
import { LinkUnderline } from '../../motion/LinkUnderline'
import { Container } from '../../ui/Container'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import styles from './ContactBlock.module.css'

export interface ContactLink {
  key: string
  label: string
  href: string
  external?: boolean
}

export interface ContactBlockProps {
  id: string
  title: string
  links: readonly ContactLink[]
  /** Aviso para leitor de tela em links que abrem nova aba. */
  newTabLabel: string
}

export function ContactBlock({ id, title, links, newTabLabel }: ContactBlockProps) {
  const headingId = useId()
  return (
    <Container>
      <section id={id} className={styles.contact} aria-labelledby={headingId}>
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        <ul role="list" className={styles.links}>
          {links.map((l) => (
            <li key={l.key}>
              <LinkUnderline href={l.href} {...(l.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {l.label}
                {l.external && <VisuallyHidden> {newTabLabel}</VisuallyHidden>}
              </LinkUnderline>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
