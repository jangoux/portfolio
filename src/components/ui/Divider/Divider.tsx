import styles from './Divider.module.css'

export interface DividerProps {
  tone?: 'subtle' | 'strong'
  orientation?: 'horizontal' | 'vertical'
  /** Decorativo por padrão (escondido do leitor de tela). */
  decorative?: boolean
}

export function Divider({ tone = 'subtle', orientation = 'horizontal', decorative = true }: DividerProps) {
  return (
    <hr
      className={styles.divider}
      data-tone={tone}
      data-orientation={orientation}
      aria-hidden={decorative || undefined}
      aria-orientation={orientation === 'vertical' ? 'vertical' : undefined}
    />
  )
}
