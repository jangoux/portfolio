import { useId } from 'react'
import { publicAsset } from '../../../content/links'
import type { Client } from '../../../content/clients'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import styles from './ClientStrip.module.css'

export interface ClientStripProps {
  title: string
  clients: readonly Client[]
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
          {clients.map((c) => (
            <li key={c.name}>
              {c.logo ? <img className={styles.logo} src={publicAsset(c.logo)} alt={c.name} /> : c.name}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  )
}
