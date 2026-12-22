import styles from './CardGrid.module.css'

/** Ícones de traço (24×24) para os cards. */
const ICONS = {
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M17 14H7',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  handshake: 'M3 12l4-4 4 3 3-3 7 7-4 4-3-3-2 2-3-3M7 8l-4 4 5 5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
} as const

export type CardIcon = keyof typeof ICONS

export interface CardGridItem {
  title: string
  text: string
  icon?: CardIcon
}

/** Grade de cards brancos com borda cinza: um card por ideia (ex.: aprendizados). */
export function CardGrid({ items }: { items: readonly CardGridItem[] }) {
  return (
    <ul role="list" className={styles.grid} data-wide>
      {items.map((it, i) => (
        <li key={it.title} className={styles.card}>
          <span className={styles.top}>
          {it.icon && (
            <span className={styles.icon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d={ICONS[it.icon]} />
              </svg>
            </span>
          )}
            <span className={styles.num} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          </span>
          <p className={styles.title}>{it.title}</p>
          <p className={styles.text}>{it.text}</p>
        </li>
      ))}
    </ul>
  )
}
