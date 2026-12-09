import { useId } from 'react'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import { AboutSide, type AboutSideProps } from '../AboutSide'
import styles from './About.module.css'

export interface AboutProps {
  id: string
  title: string
  /** Os dois lados, na ordem: profissional e pessoal. */
  sides: readonly (AboutSideProps & { key: string })[]
}

/** "Sobre mim" numa faixa bege na largura toda da tela. */
export function About({ id, title, sides }: AboutProps) {
  const headingId = useId()
  return (
    <section id={id} className={styles.about} aria-labelledby={headingId}>
      <Container>
        <div className={styles.inner}>
          <Label as="h2" id={headingId} tone="muted">
            {title}
          </Label>
          {sides.map(({ key, ...side }) => (
            <AboutSide key={key} {...side} />
          ))}
        </div>
      </Container>
    </section>
  )
}
