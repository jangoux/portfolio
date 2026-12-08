import styles from './MockStickyNotes.module.css'

export interface MockStickyNotesProps {
  label: string
  notes: readonly string[]
}

/** Post-its de discovery com o que os usuários disseram. */
export function MockStickyNotes({ label, notes }: MockStickyNotesProps) {
  return (
    <div className={styles.board}>
      <span className={styles.label}>{label}</span>
      {notes.map((n, i) => (
        <span key={n} className={styles.note} data-index={i}>
          {n}
        </span>
      ))}
    </div>
  )
}
