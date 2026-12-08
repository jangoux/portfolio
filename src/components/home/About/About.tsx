import { useId } from 'react'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import styles from './About.module.css'

export interface AboutProps {
  id: string
  title: string
  /** O primeiro parágrafo em destaque; os seguintes em texto secundário. */
  paragraphs: readonly string[]
}

export function About({ id, title, paragraphs }: AboutProps) {
  const headingId = useId()
  return (
    <Container>
      <section id={id} className={styles.about} aria-labelledby={headingId}>
        <Label as="h2" id={headingId} tone="muted">
          {title}
        </Label>
        <div className={styles.text}>
          {paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>
    </Container>
  )
}
