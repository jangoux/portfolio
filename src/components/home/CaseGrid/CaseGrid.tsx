import { useTranslation } from 'react-i18next'
import type { CaseSummary } from '../../../content/cases'
import { Section } from '../../ui/Section'
import { CaseCard } from '../CaseCard'
import { sceneFor } from '../caseScenes'
import styles from './CaseGrid.module.css'

export interface CaseGridProps {
  id: string
  cases: readonly CaseSummary[]
  locale: string
}

export function CaseGrid({ id, cases, locale }: CaseGridProps) {
  const { t } = useTranslation()

  return (
    <Section
      id={id}
      label={t('home.cases.title')}
      tone="surface"
      spacing="none"
    >
      <ul role="list" className={styles.grid}>
        {cases.map((c) => {
          const copy = `home.cases.${c.slug}` as const
          return (
            <li key={c.slug}>
              <CaseCard
                to={`/${locale}/cases/${c.slug}`}
                description={t(`${copy}.description`)}
                title={t(`${copy}.title`)}
                tags={t(`${copy}.tags`, { returnObjects: true })}
                tagsLabel={t('home.cases.tagsLabel')}
                cta={t('home.cases.cta')}
                illustration={(active) => sceneFor(c.slug, { active })}
                illustrationAlt={t(`${copy}.illustrationAlt`)}
              />
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
