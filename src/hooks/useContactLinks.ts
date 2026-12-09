import { useTranslation } from 'react-i18next'
import type { ContactLink } from '../components/home/ContactCard'
import { links, mailto, publicAsset, whatsappUrl } from '../content/links'

/** Botões do card de contato (email, currículo, LinkedIn, WhatsApp), usados na home e no fim dos cases. */
export function useContactLinks(): ContactLink[] {
  const { t } = useTranslation()
  return [
    { key: 'email', label: t('home.contact.email'), href: mailto(links.email), email: true },
    ...(links.cv ? [{ key: 'cv', label: t('home.contact.cv'), href: publicAsset(links.cv), external: true }] : []),
    { key: 'linkedin', label: t('home.contact.linkedin'), href: links.linkedin, external: true },
    ...(links.whatsapp
      ? [{ key: 'whatsapp', label: t('home.contact.whatsapp'), href: whatsappUrl(links.whatsapp), external: true }]
      : []),
  ]
}
