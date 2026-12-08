import { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useFinePointer } from '../../../hooks/useFinePointer'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { Highlight, splitTerm } from '../../motion/Highlight'
import { PresenceCursor } from '../../motion/PresenceCursor'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import { Label } from '../../ui/Label'
import { GiantName } from '../GiantName'
import styles from './Hero.module.css'

export interface HeroProps {
  /** Âncora da lista de cases, para o botão. */
  casesHref: string
}

/**
 * Nome gigante, uma linha de apoio e o botão. Depois que o nome sobe, um cursor
 * "Ivan" marca as palavras do termo destacado e deixa um recado.
 * Sem mouse ou com movimento reduzido: as marcas já aparecem acesas, sem cursor.
 */
export function Hero({ casesHref }: HeroProps) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const withCursor = fine && !reduced

  const area = useRef<HTMLElement>(null)
  const [reached, setReached] = useState(-1)
  const [ready, setReady] = useState(false)

  const term = t('home.hero.highlight')
  const lines = [t('home.hero.eyebrow'), t('home.hero.lead')]

  // Monta as duas linhas com as ocorrências marcáveis, numerando na ordem de leitura
  let count = 0
  const [eyebrow, lead] = lines.map((text) =>
    splitTerm(text, term).map((part, i) => {
      if (i % 2 === 0) return part
      const n = count++
      return (
        <Highlight key={i} on={!withCursor || n <= reached}>
          {part}
        </Highlight>
      )
    }),
  )

  const onSettled = useCallback(() => setReady(true), [])

  return (
    <section ref={area} className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.stack}>
          <GiantName
            id="hero-title"
            words={[t('home.hero.firstName'), t('home.hero.lastName')]}
            area={area}
            onSettled={onSettled}
          />
          <div className={styles.row}>
            <Label as="p" tone="muted">{eyebrow}</Label>
            <p className={styles.lead}>{lead}</p>
            <div className={styles.cta}>
              <Button to={casesHref} arrow>{t('home.hero.cta')}</Button>
            </div>
          </div>
        </div>
      </Container>
      {withCursor && (
        <PresenceCursor
          name={t('home.hero.cursorName')}
          note={t('home.hero.cursorNote')}
          area={area}
          targets={() => [...(area.current?.querySelectorAll<HTMLElement>('[data-highlight]') ?? [])]}
          play={ready}
          onReach={setReached}
        />
      )}
    </section>
  )
}
