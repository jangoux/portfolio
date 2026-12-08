import type { MDXComponents } from 'mdx/types'
import { Callout } from './Callout'
import { Figure } from './Figure'
import { Quote } from './Quote'

/** Componentes disponíveis dentro dos MDX dos cases, sem precisar importar. */
export const mdxComponents: MDXComponents = {
  Figure,
  Quote,
  Callout,
  img: ({ src = '', alt = '' }) => <Figure src={src} alt={alt} />,
  a: ({ href = '', children }) => {
    const external = /^https?:/.test(href)
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    )
  },
}
