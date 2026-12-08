import { useEffect } from 'react'

/** Título da aba. Cada página define o seu; reage à troca de idioma. */
export function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}
