import { MDXProvider } from '@mdx-js/react'
import { Suspense, use } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { CaseBody } from '../../components/case/CaseBody'
import { CaseHero, type CaseMetaItem } from '../../components/case/CaseHero'
import { CaseTimeline, type TimelineMilestone } from '../../components/case/CaseTimeline'
import { Callout } from '../../components/case/Callout'
import { mdxComponents } from '../../components/case/mdxComponents'
import { PageLayout } from '../../components/layout/PageLayout'
import { Button } from '../../components/ui/Button'
import { Container } from '../../components/ui/Container'
import { ContactCard } from '../../components/home/ContactCard'
import { useContactLinks } from '../../hooks/useContactLinks'
import { findCase, type CaseSource } from '../../content/caseContent'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocale } from '../../hooks/useLocale'
import styles from './CasePage.module.css'

/** Timeline de cada case, quando existir: `cases/<slug>/dados/timeline.json`. */
const timelines = import.meta.glob<{ marcos: TimelineMilestone[] }>('../../content/cases/*/dados/timeline.json', {
  eager: true,
  import: 'default',
})
const timelineFor = (slug: string) => timelines[`../../content/cases/${slug}/dados/timeline.json`]?.marcos

function CaseArticle({ source, slug }: { source: CaseSource; slug: string }) {
  const { t } = useTranslation()
  const { locale, locales } = useLocale()
  const { default: Content, frontmatter: fm, hero } = use(source.module)
  useDocumentTitle(`${fm.titulo} · ${t('meta.title')}`)

  const meta: CaseMetaItem[] = (
    [
      ['client', fm.cliente],
      ['role', fm.papel],
      ['team', fm.time_atual],
      ['period', fm.periodo],
      ['tools', fm.ferramentas?.join(', ')],
    ] as const
  ).flatMap(([key, value]) => (value ? [{ label: t(`case.meta.${key}`), value }] : []))

  const milestones = timelineFor(slug)
  const language = locales.find((l) => l.code === locale)?.label

  return (
    <article lang={source.isFallback ? source.locale : undefined}>
      {source.isFallback && (
        <Callout tone="highlight">
          <p lang={locale}>{t('case.missingTranslation', { language })}</p>
        </Callout>
      )}
      <CaseHero
        title={fm.titulo}
        summary={fm.resumo}
        metrics={fm.metricas_destaque?.map((m) => ({ value: m.valor.replace('-', '\u2212'), label: m.rotulo }))}
        metricsLabel={t('case.metrics')}
        meta={meta}
        stage={hero}
      />
      <div className={styles.layout} data-timeline={milestones ? true : undefined}>
        {milestones && (
          <div className={styles.timeline}>
            <CaseTimeline
              milestones={milestones}
              label={t('case.timeline')}
              containerId="case-body"
              nowLabel={t('case.now')}
            />
          </div>
        )}
        <div id="case-body" className={styles.body}>
          <CaseBody>
            <MDXProvider components={mdxComponents}>
              <Content />
            </MDXProvider>
          </CaseBody>
        </div>
      </div>
    </article>
  )
}

export function CasePage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()
  const { locale } = useLocale()
  const source = findCase(slug, locale)
  const contactLinks = useContactLinks()

  return (
    <PageLayout>
      <Container>
        <div className={styles.back}>
          <Button to={`/${locale}#cases`} variant="ghost">
            {`← ${t('case.backToCases')}`}
          </Button>
        </div>
        {source ? (
          <Suspense fallback={null}>
            <CaseArticle source={source} slug={slug} />
          </Suspense>
        ) : (
          <p className={styles.missing}>{t('case.notFound')}</p>
        )}
      </Container>
      {source && (
        <div className={styles.contact}>
          <ContactCard
            id="contact"
            title={t('case.contactTitle')}
            links={contactLinks}
            newTabLabel={t('home.contact.newTab')}
          />
        </div>
      )}
    </PageLayout>
  )
}
