import { useEffect, useState } from 'react'
import { sectionId } from './sectionId'
import styles from './CaseTimeline.module.css'

export interface TimelineMilestone {
  id: string
  data: string
  titulo: string
  /** Título da seção do case que este marco destaca. */
  secao: string
  aproximada?: boolean
}

export interface CaseTimelineProps {
  milestones: readonly TimelineMilestone[]
  label: string
  /** Id do elemento cujo scroll define o preenchimento (o corpo do case). */
  containerId: string
}

/**
 * Timeline flutuante: coluna fixa no desktop, barra fina no topo no celular.
 * O marco da seção em tela fica em pêssego; o preenchimento acompanha a leitura; marcos rolam até a seção.
 */
export function CaseTimeline({ milestones, label, containerId }: CaseTimelineProps) {
  const [current, setCurrent] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  // Seção em tela
  useEffect(() => {
    const ids = [...new Set(milestones.map((m) => sectionId(m.secao)))]
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e)
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]
        if (hit) setCurrent(hit.target.id)
      },
      { rootMargin: '-30% 0px -60% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [milestones])

  // Preenchimento: quanto do corpo do case já foi lido
  useEffect(() => {
    const el = document.getElementById(containerId)
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const total = r.height - window.innerHeight * 0.5
      const read = window.innerHeight * 0.5 - r.top
      setProgress(Math.min(1, Math.max(0, read / Math.max(total, 1))))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [containerId])

  const go = (secao: string) => (e: React.MouseEvent) => {
    // HashRouter: o # é da rota, então a rolagem é feita aqui
    e.preventDefault()
    document.getElementById(sectionId(secao))?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const active = milestones.filter((m) => sectionId(m.secao) === current)
  const pct = `${Math.round(progress * 100)}%`

  return (
    <>
      <nav className={styles.timeline} aria-label={label}>
        <p className={styles.heading}>{label}</p>
        <ol role="list" className={styles.list} style={{ '--fill': pct } as React.CSSProperties}>
          {milestones.map((m) => {
            const isCurrent = sectionId(m.secao) === current
            return (
              <li key={m.id} className={styles.item} data-current={isCurrent || undefined}>
                <a href={`#${sectionId(m.secao)}`} onClick={go(m.secao)} aria-current={isCurrent ? 'step' : undefined}>
                  <span className={styles.date}>{m.aproximada ? `~ ${m.data}` : m.data}</span>
                  <span className={styles.title}>{m.titulo}</span>
                </a>
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Celular: barra fina no topo com o marco atual */}
      <div className={styles.bar} aria-hidden="true">
        <div className={styles.barFill} style={{ width: pct }} />
        {active[0] && (
          <p className={styles.barLabel}>
            <span>{active[0].data}</span> {active[0].titulo}
          </p>
        )}
      </div>
    </>
  )
}
