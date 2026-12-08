import type { AnchorHTMLAttributes } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import styles from './LinkUnderline.module.css'

type AsLink = Omit<LinkProps, 'className'> & { href?: never; className?: string }
type AsAnchor = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string; to?: never; className?: string }

export type LinkUnderlineProps = AsLink | AsAnchor

/** Link cujo sublinhado entra pela esquerda no hover e sai pela direita. `to` = rota, `href` = externo. */
export function LinkUnderline({ className, children, ...props }: LinkUnderlineProps) {
  const cls = className ? `${styles.link} ${className}` : styles.link
  // O traço fica num span interno: o padding do link (alvo de toque) não o afasta do texto
  const inner = <span className={styles.line}>{children}</span>
  if ('to' in props && props.to !== undefined) return <Link {...(props as LinkProps)} className={cls}>{inner}</Link>
  return <a {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)} className={cls}>{inner}</a>
}
