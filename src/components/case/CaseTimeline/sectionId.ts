/** Id de âncora a partir do título da seção ("O choque com a realidade" → "o-choque-com-a-realidade"). */
export function sectionId(title: string) {
  return title
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}
