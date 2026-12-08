import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import { VisuallyHidden } from '../../ui/VisuallyHidden'
import { heroScene } from '../caseScenes'
import styles from './Hero.module.css'

export interface HeroProps {
  /** Âncora da lista de cases, para o botão. */
  casesHref: string
}

export function Hero({ casesHref }: HeroProps) {
  const { t } = useTranslation()
  const [active, setActive] = useState(false)

  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.grid}>
          <div className={styles.intro}>
            <Label as="p" tone="muted">{t('home.hero.eyebrow')}</Label>
            <div className={styles.heading}>
              <h1 id="hero-title" className={styles.title}>
                {t('home.hero.firstName')} {t('home.hero.lastName')}
              </h1>
              <p className={styles.lead}>{t('home.hero.lead')}</p>
            </div>
            <div>
              <Button to={casesHref}>{t('home.hero.cta')}</Button>
            </div>
          </div>
          <figure
            className={styles.art}
            onPointerEnter={() => setActive(true)}
            onPointerLeave={() => setActive(false)}
          >
            {heroScene(active)}
            <figcaption><VisuallyHidden>{t('home.hero.illustrationAlt')}</VisuallyHidden></figcaption>
          </figure>
        </div>
      </Container>
    </section>
  )
}
