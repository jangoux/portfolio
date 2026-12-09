import { useId } from 'react'
import { motion } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import styles from './SegmentedControl.module.css'

export interface SegmentedOption<T extends string | number> {
  value: T
  label: string
}

export interface SegmentedControlProps<T extends string | number> {
  options: readonly SegmentedOption<T>[]
  value: T
  onChange: (value: T) => void
  /** Nome do grupo para leitores de tela. */
  label: string
}

/** Botões lado a lado; a pílula escura desliza até a opção escolhida. */
export function SegmentedControl<T extends string | number>({ options, value, onChange, label }: SegmentedControlProps<T>) {
  const pill = useId()
  const reduced = useReducedMotion()
  return (
    <div role="group" aria-label={label} className={styles.root}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            className={styles.option}
            aria-pressed={active}
            data-active={active || undefined}
            onClick={() => onChange(o.value)}
          >
            {active && (
              <motion.span
                layoutId={pill}
                className={styles.pill}
                transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <span className={styles.text}>{o.label}</span>
          </button>
        )
      })}
    </div>
  )
}
