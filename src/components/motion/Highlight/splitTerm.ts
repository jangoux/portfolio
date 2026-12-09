/** Separa `text` nas ocorrências de `term` (sem diferenciar maiúsculas). Ímpares são as ocorrências. */
export function splitTerm(text: string, term: string): string[] {
  if (!term) return [text]
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  // Só a palavra inteira: "Design" não marca metade de "Designer"
  return text.split(new RegExp(`(?<![\\p{L}])(${escaped})(?![\\p{L}])`, 'iu'))
}
