import { useTranslation } from 'react-i18next'
import { About } from '../../components/home/About'
import { CaseGrid } from '../../components/home/CaseGrid'
import { ContactCard, type ContactLink } from '../../components/home/ContactCard'
import { FarewellDoodle } from '../../components/home/FarewellDoodle'
import { Hero } from '../../components/home/Hero'
import { PageLayout } from '../../components/layout/PageLayout'
import { cases } from '../../content/cases'
import { clients } from '../../content/clients'
import { links, mailto, publicAsset, whatsappUrl } from '../../content/links'
import { photos } from '../../content/photos'
import { useDocumentTitle } from '../../hooks/useDocumentTitle'
import { useLocale } from '../../hooks/useLocale'
import styles from './HomePage.module.css'
import { aboutPhotos } from '../../content/aboutPhotos'
import { PolaroidWall } from '../../components/home/PolaroidWall'
import farewellPhoto from '../../../referencia/farewell-photo.webp'

/** Âncoras usadas pelo cabeçalho (`#/pt-BR#cases`). */
const HOME_SECTIONS = { cases: 'cases', about: 'about', contact: 'contact' } as const

export function HomePage() {
  const { t } = useTranslation()
  const { locale } = useLocale()
  useDocumentTitle(t('meta.title'))

  const contactLinks: ContactLink[] = [
    { key: 'email', label: t('home.contact.email'), href: mailto(links.email), email: true },
    ...(links.cv ? [{ key: 'cv', label: t('home.contact.cv'), href: publicAsset(links.cv), external: true }] : []),
    { key: 'linkedin', label: t('home.contact.linkedin'), href: links.linkedin, external: true },
    ...(links.whatsapp
      ? [{ key: 'whatsapp', label: t('home.contact.whatsapp'), href: whatsappUrl(links.whatsapp), external: true }]
      : []),
  ]

  const photo = (key: keyof typeof photos) => ({
    src: photos[key] ? publicAsset(photos[key]) : undefined,
    alt: t(`home.photos.${key}.alt`),
    placeholder: t(`home.photos.${key}.placeholder`),
  })

  return (
    <PageLayout header="overlay">
      <div className={styles.stack}>
        <Hero
          casesHref={`#${HOME_SECTIONS.cases}`}
          clientTitle={t('home.clients.title')}
          clients={clients}
        />
        <CaseGrid id={HOME_SECTIONS.cases} cases={cases} locale={locale} />
        <About
          id={HOME_SECTIONS.about}
          title={t('home.about.title')}
          media={
            <PolaroidWall
              hint={t('home.about.photos.hint')}
              closeLabel={t('home.about.photos.close')}
              photos={aboutPhotos.map((p, i) => ({
                ...p,
                caption: t('home.about.photos.items', { returnObjects: true })[i],
              }))}
            />
          }
          sides={[
            {
              key: 'professional',
              title: t('home.about.professional.title'),
              paragraphs: t('home.about.professional.paragraphs', { returnObjects: true }),
            },
            {
              key: 'personal',
              title: t('home.about.personal.title'),
              paragraphs: t('home.about.personal.paragraphs', { returnObjects: true }),
              curiosities: t('home.about.personal.curiosities', { returnObjects: true }),
            },
          ]}
        />
        <ContactCard
          id={HOME_SECTIONS.contact}
          title={t('home.contact.title')}
          links={contactLinks}
          newTabLabel={t('home.contact.newTab')}
        />
      </div>
      <FarewellDoodle
        title={t('home.farewell.title')}
        photo={{ ...photo('waving'), src: farewellPhoto }}
      />
    </PageLayout>
  )
}
