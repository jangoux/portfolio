import { AnimatePresence, motion } from 'motion/react'
import type { ReactNode } from 'react'
import { transition } from '../../../motion/presets'
import styles from './ChartTooltip.module.css'

export interface ChartTooltipProps {
  open: boolean
  /** Posição em % do contêiner (o contêiner precisa ser `position: relative`). */
  x: number
  y: number
  children: ReactNode
}

/** Balão dos gráficos. Só visual: o mesmo texto já está no rótulo acessível do ponto. */
export function ChartTooltip({ open, x, y, children }: ChartTooltipProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          aria-hidden="true"
          className={styles.tip}
          style={{ '--tooltip-x': `${x}%`, '--tooltip-y': `${y}%` } as React.CSSProperties}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 4 }}
          transition={transition.ui}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
