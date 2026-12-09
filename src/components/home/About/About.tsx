import { useId } from 'react'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import { AboutSide, type AboutSideProps } from '../AboutSide'
import styles from './About.module.css'

export interface AboutProps {
  id: string
  title: string
  image: { src: string; alt: string }
  /** Os dois lados, na ordem: profissional e pessoal. */
  sides: readonly (AboutSideProps & { key: string })[]
}

/** Seção "Sobre mim", com os lados profissional e pessoal. */
export function About({ id, title, image, sides }: AboutProps) {
  const headingId = useId()
  return (
    <section id={id} className={styles.about} aria-labelledby={headingId}>
      <Container>
        <div className={styles.inner}>
          <Label as="h2" id={headingId} tone="default">
            {title}
          </Label>
          <div className={styles.layout}>
            <div className={styles.copy}>
              {sides.map(({ key, ...side }) => (
                <AboutSide key={key} {...side} />
              ))}
            </div>
            <img className={styles.image} src={image.src} alt={image.alt} />
          </div>
        </div>
      </Container>
    </section>
  )
}
