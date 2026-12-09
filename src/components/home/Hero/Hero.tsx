import { useCallback, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useFinePointer } from '../../../hooks/useFinePointer'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { Highlight, splitTerm } from '../../motion/Highlight'
import { PresenceCursor } from '../../motion/PresenceCursor'
import { Button } from '../../ui/Button'
import { Container } from '../../ui/Container'
import type { Client } from '../../../content/clients'
import { ClientStrip } from '../ClientStrip'
import { GiantName } from '../GiantName'
import styles from './Hero.module.css'

export interface HeroProps {
  /** Âncora da lista de cases, para o botão. */
  casesHref: string
  clientTitle: string
  clients: readonly Client[]
}

/**
 * Nome gigante, uma linha de apoio e o botão. Depois que o nome sobe, um cursor
 * "Ivan" marca a primeira ocorrência do termo destacado e deixa um recado nela.
 * Sem mouse ou com movimento reduzido: as marcas já aparecem acesas, sem cursor.
 */
export function Hero({ casesHref, clientTitle, clients }: HeroProps) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const withCursor = fine && !reduced

  const area = useRef<HTMLElement>(null)
  const [reached, setReached] = useState(-1)
  const [ready, setReady] = useState(false)

  const term = t('home.hero.highlight')
  const lead = t('home.hero.lead')
  const location = t('home.hero.location')
  const countrySeparator = location.lastIndexOf('–')
  const region = countrySeparator >= 0 ? location.slice(0, countrySeparator + 1) : ''
  const country = countrySeparator >= 0 ? location.slice(countrySeparator + 1) : location

  // Marca só a primeira ocorrência do termo: o cursor vai até ela e deixa o recado apontando para ela.
  let count = 0
  const leadParts = splitTerm(lead, term).map((part, i) => {
    if (i % 2 === 0) return part
    if (count++ > 0) return part
    return (
      <Highlight key={i} on={!withCursor || reached >= 0}>
        {part}
      </Highlight>
    )
  })

  const onSettled = useCallback(() => setReady(true), [])

  return (
    <section ref={area} className={styles.hero} aria-labelledby="hero-title">
      <Container>
        <div className={styles.stack}>
          <GiantName
            id="hero-title"
            words={[t('home.hero.firstName'), t('home.hero.lastName')]}
            onSettled={onSettled}
            highlight="UX"
          />
          <div className={styles.row}>
            <div className={styles.details}>
              <p className={styles.lead}>
                <span>{leadParts}</span>
                <span className={styles.location}>
                  <span aria-hidden="true">· </span>
                  {region}
                  <span className={styles.country}>
                    {country}
                    <svg className={styles.paraFlag} viewBox="0 0 30 20" aria-hidden="true">
                      <rect width="30" height="20" fill="#ef2b2d" />
                      <path d="M-2 0h8l26 18v6h-8L-2 6z" fill="#fff" />
                      <polygon points="15,6 16.2,9.7 20.2,9.7 17,12 18.2,16 15,13.7 11.8,16 13,12 9.8,9.7 13.8,9.7" fill="#1e3a8a" />
                    </svg>
                  </span>
                </span>
              </p>
              <div className={styles.clients}>
                <ClientStrip title={clientTitle} clients={clients} contained={false} layout="strip" />
              </div>
              <div className={styles.cta}>
                <Button to={casesHref} size="lg" arrow>{t('home.hero.cta')}</Button>
              </div>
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
