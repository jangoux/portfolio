import { useId } from 'react'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import styles from './ClientStrip.module.css'

export interface ClientStripProps {
  title: string
  clients: readonly string[]
}

export function ClientStrip({ title, clients }: ClientStripProps) {
  const headingId = useId()
  return (
    <Container>
      <section className={styles.strip} aria-labelledby={headingId}>
        <Label as="h2" id={headingId} tone="muted">
          {title}
        </Label>
        <ul role="list" className={styles.list}>
          {clients.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
