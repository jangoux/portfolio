import { useTranslation } from 'react-i18next'
import { About } from '../../components/home/About'
import { CaseGrid } from '../../components/home/CaseGrid'
import { ClientStrip } from '../../components/home/ClientStrip'
import { ContactBlock, type ContactLink } from '../../components/home/ContactBlock'
import { Hero } from '../../components/home/Hero'
import { Reveal } from '../../components/motion/Reveal'
import { PageLayout } from '../../components/layout/PageLayout'
import { cases } from '../../content/cases'
import { clients } from '../../content/clients'
import { links, mailto, whatsappUrl } from '../../content/links'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocale } from '../../hooks/useLocale'
import styles from './HomePage.module.css'

/** Âncoras usadas pelo cabeçalho (`#/pt-BR#cases`). */
const HOME_SECTIONS = { cases: 'cases', about: 'about', contact: 'contact' } as const

export function HomePage() {
  const { t } = useTranslation()
  const { locale } = useLocale()
  useDocumentTitle(t('meta.title'))

  const contactLinks: ContactLink[] = [
    { key: 'email', label: links.email, href: mailto(links.email) },
    { key: 'linkedin', label: t('home.contact.linkedin'), href: links.linkedin, external: true },
    ...(links.whatsapp
      ? [{ key: 'whatsapp', label: t('home.contact.whatsapp'), href: whatsappUrl(links.whatsapp), external: true }]
      : []),
  ]

  return (
    <PageLayout header="overlay">
      <div className={styles.stack}>
        <Hero casesHref={`#${HOME_SECTIONS.cases}`} />
        <Reveal>
          <ClientStrip title={t('home.clients.title')} clients={clients} />
        </Reveal>
        <Reveal>
          <CaseGrid id={HOME_SECTIONS.cases} cases={cases} locale={locale} />
        </Reveal>
        <Reveal>
          <About
            id={HOME_SECTIONS.about}
            title={t('home.about.title')}
            paragraphs={t('home.about.paragraphs', { returnObjects: true })}
          />
        </Reveal>
        <Reveal>
          <ContactBlock
            id={HOME_SECTIONS.contact}
            title={t('home.contact.title')}
            links={contactLinks}
            newTabLabel={t('home.contact.newTab')}
          />
        </Reveal>
      </div>
    </PageLayout>
  )
}
