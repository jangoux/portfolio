/** Separa `text` nas ocorrências de `term` (sem diferenciar maiúsculas). Ímpares são as ocorrências. */
export function splitTerm(text: string, term: string): string[] {
  if (!term) return [text]
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return text.split(new RegExp(`(${escaped})`, 'i'))
}
