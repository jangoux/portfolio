import { MDXProvider } from '@mdx-js/react'
import { Suspense, use } from 'react'
import { useTranslation } from 'react-i18next'
import { useParams } from 'react-router-dom'
import { CaseBody } from '../../components/case/CaseBody'
import { CaseHero, type CaseMetaItem } from '../../components/case/CaseHero'
import { Callout } from '../../components/case/Callout'
import { mdxComponents } from '../../components/case/mdxComponents'
import { PageLayout } from '../../components/layout/PageLayout'
import { Button } from '../../components/ui/Button'
import { Container } from '../../components/ui/Container'
import { findCase, type CaseSource } from '../../content/caseContent'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocale } from '../../hooks/useLocale'
import styles from './CasePage.module.css'

function CaseArticle({ source }: { source: CaseSource }) {
  const { t } = useTranslation()
  const { locale, locales } = useLocale()
  const { default: Content, frontmatter: fm } = use(source.module)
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
      />
      <Container width="narrow">
        <CaseBody>
          <MDXProvider components={mdxComponents}>
            <Content />
          </MDXProvider>
        </CaseBody>
      </Container>
    </article>
  )
}

export function CasePage() {
  const { t } = useTranslation()
  const { slug = '' } = useParams()
  const { locale } = useLocale()
  const source = findCase(slug, locale)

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
            <CaseArticle source={source} />
          </Suspense>
        ) : (
          <p className={styles.missing}>{t('case.notFound')}</p>
        )}
      </Container>
    </PageLayout>
  )
}
