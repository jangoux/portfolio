import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'
import styles from './Button.module.css'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg'

interface Common {
  variant?: Variant
  size?: Size
  /** Mostra uma seta (→) depois do texto, decorativa. */
  arrow?: boolean
  /** Pulsa uma vez para chamar atenção (troque de false para true). */
  pulse?: boolean
  children: ReactNode
}

type AsButton = Common & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className'> & { to?: never; href?: never }
type AsLink = Common & Omit<LinkProps, 'className'> & { href?: never }
type AsAnchor = Common & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'className'> & { href: string; to?: never }

export type ButtonProps = AsButton | AsLink | AsAnchor

/** Botão ou link com cara de botão. `to` = rota interna, `href` = link externo. */
export function Button(props: ButtonProps) {
  const { variant = 'primary', size = 'md', arrow = false, pulse = false, children, ...rest } = props
  const className = styles.button
  const content = (
    <>
      <span>{children}</span>
      {arrow && <span className={styles.arrow} aria-hidden="true">→</span>}
    </>
  )
  const data = { 'data-variant': variant, 'data-size': size, 'data-pulse': pulse || undefined }

  if ('to' in rest && rest.to !== undefined) {
    return <Link {...(rest as LinkProps)} {...data} className={className}>{content}</Link>
  }
  if ('href' in rest && rest.href !== undefined) {
    return <a {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)} {...data} className={className}>{content}</a>
  }
  const buttonProps = rest as ButtonHTMLAttributes<HTMLButtonElement>
  return <button type="button" {...buttonProps} {...data} className={className}>{content}</button>
}
