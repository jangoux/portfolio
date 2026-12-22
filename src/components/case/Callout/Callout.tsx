import type { ReactNode } from 'react'
import { Label } from '../../ui/Label'
import styles from './Callout.module.css'

export interface CalloutProps {
  children: ReactNode
  title?: ReactNode
  /** `note`: observação neutra. `highlight`: aprendizado ou resultado. */
  tone?: 'note' | 'highlight' | 'beige'
  /** `status` para avisos que aparecem depois do carregamento. */
  role?: 'note' | 'status'
}

export function Callout({ children, title, tone = 'note', role = 'note' }: CalloutProps) {
  return (
    <aside className={styles.callout} data-tone={tone} data-wide={tone === 'beige' || undefined} role={role}>
      {title && <Label>{title}</Label>}
      <div className={styles.body}>{children}</div>
    </aside>
  )
}
