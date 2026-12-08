import { useTranslation } from 'react-i18next'
import { formatHighlight, type CaseSummary } from '../../../content/cases'
import { Section } from '../../ui/Section'
import { CaseCard } from '../CaseCard'
import { sceneFor } from '../caseScenes'
import styles from './CaseGrid.module.css'

export interface CaseGridProps {
  id: string
  cases: readonly CaseSummary[]
  locale: string
}

const pad = (n: number) => String(n).padStart(2, '0')

export function CaseGrid({ id, cases, locale }: CaseGridProps) {
  const { t } = useTranslation()

  return (
    <Section
      id={id}
      label={t('home.cases.title')}
      aside={t('home.cases.counter', { current: pad(1), total: pad(cases.length) })}
      spacing="none"
    >
      <ul role="list" className={styles.grid}>
        {cases.map((c, i) => {
          const copy = `home.cases.${c.slug}` as const
          const period = c.endYear
            ? `${c.startYear} — ${c.endYear}`
            : t('home.cases.ongoing', { start: c.startYear })
          return (
            <li key={c.slug}>
              <CaseCard
                to={`/${locale}/cases/${c.slug}`}
                variant={c.variant}
                kicker={`${pad(i + 1)} · ${t(`${copy}.kicker`)}`}
                period={period}
                highlight={formatHighlight(c.highlight, locale)}
                description={t(`${copy}.highlight`)}
                title={t(`${copy}.title`)}
                cta={t('home.cases.cta')}
                illustration={(active) => sceneFor(c.slug, { active, tone: c.variant === 'dark' ? 'accent' : 'inverse' })}
                illustrationAlt={t(`${copy}.illustrationAlt`)}
              />
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
