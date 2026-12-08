import { useTranslation } from 'react-i18next'
import { CaseScene } from '../../illustration/CaseScene'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import { editorFront, searchBack } from '../caseScenes'
import styles from './Hero.module.css'

export interface HeroProps {
  /** Âncora da lista de cases, para o botão. */
  casesHref: string
}

export function Hero({ casesHref }: HeroProps) {
  const { t } = useTranslation()

  return (
    <Container>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.intro}>
          <Label as="p" tone="muted">{t('home.hero.eyebrow')}</Label>
          <div className={styles.heading}>
            <h1 id="hero-title" className={styles.title}>
              {t('home.hero.firstName')}
              <br />
              {t('home.hero.lastName')}
            </h1>
            <p className={styles.lead}>{t('home.hero.lead')}</p>
          </div>
          <div>
            <Button to={casesHref}>{t('home.hero.cta')}</Button>
          </div>
        </div>

        <div className={styles.illustration} role="img" aria-label={t('home.hero.illustrationAlt')}>
          <CaseScene back={searchBack} front={editorFront} />
        </div>
      </section>
    </Container>
  )
}
