import type { ChangeEvent } from 'react'
import { Icon } from './Icon'
import styles from './BuscaClone.module.css'

/** Data com o rótulo de placeholder ("Período - Início") e o calendário à direita, como no site. */
export function DateField({ value, onChange, label }: { value: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void; label: string }) {
  return (
    <label className={styles.field} data-date>
      <input
        type={value ? 'date' : 'text'}
        value={value}
        onChange={onChange}
        onFocus={(e) => (e.currentTarget.type = 'date')}
        onBlur={(e) => !e.currentTarget.value && (e.currentTarget.type = 'text')}
        placeholder={label}
        aria-label={label}
      />
      {!value && (
        <span className={styles.dateIcon}>
          <Icon name="calendar" size={18} />
        </span>
      )}
    </label>
  )
}
