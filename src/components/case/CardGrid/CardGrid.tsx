import styles from './CardGrid.module.css'

/** Ícones de traço (24×24) para os cards. */
const ICONS = {
  chart: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
  keyboard: 'M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M17 14H7',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  handshake: 'M3 12l4-4 4 3 3-3 7 7-4 4-3-3-2 2-3-3M7 8l-4 4 5 5',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
  flame: 'M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z',
  book: 'M4 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6M20 4v14h-6',
  spark: 'M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18',
  swap: 'M7 4L3 8l4 4M3 8h14M17 12l4 4-4 4M21 16H7',
  layout: 'M3 4h18v16H3zM3 9h18M9 9v11',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7M18 14a6 6 0 0 1 4 7',
  bug: 'M8 8h8v6a4 4 0 0 1-8 0zM12 4v4M3 13h5M16 13h5M4 7l4 3M20 7l-4 3M4 20l4-3M20 20l-4-3',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  puzzle: 'M4 8h4a2 2 0 1 1 4 0h4v4a2 2 0 1 1 0 4v4H4z',
} as const

export type CardIcon = keyof typeof ICONS

export interface CardGridItem {
  title: string
  text: string
  icon?: CardIcon
}

/** Grade de cards brancos com borda cinza: um card por ideia (ex.: aprendizados). */
/** columns: número fixo de colunas no desktop (no celular, sempre uma). */
export function CardGrid({ items, columns }: { items: readonly CardGridItem[]; columns?: 2 | 3 }) {
  return (
    <ul role="list" className={styles.grid} data-columns={columns} data-wide>
      {items.map((it, i) => (
        <li key={it.title} className={styles.card}>
          <span className={styles.top}>
          {it.icon && (
            <span className={styles.icon}>
              <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
