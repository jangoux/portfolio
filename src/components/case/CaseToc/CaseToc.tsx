import { useEffect, useState } from 'react'
import styles from './CaseToc.module.css'

export interface TocItem {
  id: string
  label: string
}

/** Índice flutuante: fica preso na coluna e marca a seção que está na tela. */
export function CaseToc({ items, label }: { items: readonly TocItem[]; label: string }) {
  const [current, setCurrent] = useState(items[0]?.id)

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setCurrent(visible[0].target.id)
      },
      { rootMargin: '-20% 0px -70% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [items])

  const go = (id: string) => (e: React.MouseEvent) => {
    // HashRouter: o # já é da rota, então rola na mão
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setCurrent(id)
  }

  return (
    <nav className={styles.toc} aria-label={label}>
      <p className={styles.heading}>{label}</p>
      <ol role="list">
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} onClick={go(i.id)} aria-current={current === i.id ? 'location' : undefined}>
              {i.label}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
