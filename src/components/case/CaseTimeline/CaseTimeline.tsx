import { useEffect, useRef, useState } from 'react'
import { scrollToSection } from './scrollToSection'
import { sectionId } from './sectionId'
import styles from './CaseTimeline.module.css'

export interface TimelineMilestone {
  id: string
  data: string
  titulo: string
  /** Título da seção (h2 ou h3) do case que este marco destaca. */
  secao: string
  aproximada?: boolean
}

export interface CaseTimelineProps {
  milestones: readonly TimelineMilestone[]
  label: string
  /** Id do corpo do case: de lá saem as seções (h2) e o preenchimento da leitura. */
  containerId: string
  /** Rótulo grande das seções sem ano ("Em andamento"). */
  nowLabel: string
}

interface Section {
  id: string
  label: string
  milestones: TimelineMilestone[]
}

/** Lê os h2 do corpo e pendura cada marco no h2 que contém a seção dele (o próprio h2 ou um h3 dentro). */
function readSections(container: HTMLElement, milestones: readonly TimelineMilestone[]): Section[] {
  const heads = [...container.querySelectorAll<HTMLElement>('h2[id], h3[id]')]
  const sections: Section[] = []
  const parentOf = new Map<string, Section>()
  for (const h of heads) {
    if (h.tagName === 'H2') sections.push({ id: h.id, label: h.textContent ?? '', milestones: [] })
    const current = sections[sections.length - 1]
    if (current) parentOf.set(h.id, current)
  }
  for (const m of milestones) parentOf.get(sectionId(m.secao))?.milestones.push(m)
  return sections
}

/** Anos de uma seção, para o rótulo grande: "2024", "2025–26", "Hoje". */
function yearsOf(ms: readonly TimelineMilestone[], nowLabel: string) {
  const years = ms.flatMap((m) => m.data.match(/\d{4}/g) ?? []).map(Number)
  if (!years.length) return ms.length ? nowLabel : ''
  const min = Math.min(...years)
  const max = Math.max(...years)
  return min === max ? String(min) : `${min}–${String(max).slice(2)}`
}

const dateOf = (m: TimelineMilestone) => (m.aproximada ? `~ ${m.data}` : m.data)

/**
 * Índice + timeline flutuantes. Coluna fixa no desktop, barra fina no topo no celular.
 * A seção em tela abre e mostra seus marcos; o marco cuja seção já foi alcançada fica em pêssego.
 */
export function CaseTimeline({ milestones, label, containerId, nowLabel }: CaseTimelineProps) {
  const [sections, setSections] = useState<Section[]>([])
  const [currentSection, setCurrentSection] = useState<string | null>(null)
  const [currentTarget, setCurrentTarget] = useState<string | null>(null)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Os títulos vêm do MDX: lê depois que o DOM foi pintado
    const raf = requestAnimationFrame(() => {
      const el = document.getElementById(containerId)
      if (el) setSections(readSections(el, milestones))
    })
    return () => cancelAnimationFrame(raf)
  }, [containerId, milestones])

  useEffect(() => {
    const el = document.getElementById(containerId)
    if (!el) return
    const targets = [...new Set(milestones.map((m) => sectionId(m.secao)))]
    let raf = 0
    const lastPassed = (ids: string[], line: number) => {
      let best: { id: string; top: number } | null = null
      for (const id of ids) {
        const top = document.getElementById(id)?.getBoundingClientRect().top
        if (top !== undefined && top <= line && (!best || top > best.top)) best = { id, top }
      }
      return best?.id ?? null
    }
    const update = () => {
      raf = 0
      const line = window.innerHeight * 0.35
      setCurrentSection(
        lastPassed(
          sections.map((s) => s.id),
          line,
        ),
      )
      setCurrentTarget(lastPassed(targets, line))
      const r = el.getBoundingClientRect()
      const read = window.innerHeight * 0.5 - r.top
      setProgress(Math.min(1, Math.max(0, read / Math.max(r.height - window.innerHeight * 0.5, 1))))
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
  }, [containerId, milestones, sections])

  const go = (id: string) => (e: React.MouseEvent) => {
    // HashRouter: o # é da rota, então a rolagem é feita aqui
    e.preventDefault()
    scrollToSection(id)
  }

  // Mantém a seção aberta visível dentro da coluna, sem mexer na rolagem da página
  const navRef = useRef<HTMLElement>(null)
  useEffect(() => {
    const nav = navRef.current
    const item = currentSection ? nav?.querySelector<HTMLElement>(`[data-section="${currentSection}"]`) : null
    if (!nav || !item) return
    const t = window.setTimeout(() => {
      const top = item.offsetTop - nav.offsetTop
      const bottom = top + item.offsetHeight
      if (top < nav.scrollTop) nav.scrollTo({ top: top - 8, behavior: 'smooth' })
      else if (bottom > nav.scrollTop + nav.clientHeight) nav.scrollTo({ top: bottom - nav.clientHeight + 8, behavior: 'smooth' })
    }, 220)
    return () => window.clearTimeout(t)
  }, [currentSection])

  // O ano só aparece quando muda em relação à seção de cima
  const yearLabels = sections.map((s) => (s.milestones.length ? yearsOf(s.milestones, nowLabel) : ''))

  const pct = `${Math.round(progress * 100)}%`
  const openSection = sections.find((s) => s.id === currentSection)
  // Antes de chegar na primeira seção, tudo é futuro
  const currentIdx = sections.findIndex((s) => s.id === currentSection)
  const activeMilestone =
    openSection?.milestones.find((m) => sectionId(m.secao) === currentTarget) ?? openSection?.milestones[0]

  return (
    <>
      <nav ref={navRef} className={styles.nav} aria-label={label}>
        <p className={styles.heading}>{label}</p>
        <ol role="list" className={styles.list} style={{ '--fill': pct } as React.CSSProperties}>
          {sections.map((s, i) => {
            const open = s.id === currentSection
            const state = i < currentIdx ? 'past' : i === currentIdx ? 'current' : 'future'
            const year = yearLabels[i]
            const prev = yearLabels.slice(0, i).filter(Boolean).pop()
            const showYear = !!year && (year !== prev || open)
            return (
              <li
                key={s.id}
                className={styles.section}
                data-current={open || undefined}
                data-state={state}
                data-section={s.id}
              >
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  aria-current={open ? 'location' : undefined}
                  className={styles.sectionLink}
                >
                  {showYear && <span className={styles.year}>{year}</span>}
                  <span className={styles.label}>{s.label}</span>
                </a>
                {s.milestones.length > 0 && (
                  // Abre com transição de CSS (grid 0fr → 1fr). Animar `height: auto` no Motion
                  // chama window.scrollTo para medir e interrompe a rolagem suave do clique.
                  <div className={styles.reveal} data-open={open || undefined} inert={!open}>
                    <ol role="list" className={styles.milestones}>
                      {s.milestones.map((m) => {
                        const active = m === activeMilestone
                        return (
                          <li key={m.id} className={styles.milestone} data-active={active || undefined}>
                            <a
                              href={`#${sectionId(m.secao)}`}
                              onClick={go(sectionId(m.secao))}
                              aria-current={active ? 'step' : undefined}
                            >
                              <span className={styles.date}>{dateOf(m)}</span>
                              <span className={styles.title}>{m.titulo}</span>
                            </a>
                          </li>
                        )
                      })}
                    </ol>
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </nav>

      {/* Celular: barra fina no topo com a seção e o marco atual */}
      <div className={styles.bar} aria-hidden="true">
        <div className={styles.barFill} style={{ '--fill': pct } as React.CSSProperties} />
        {openSection && (
          <p className={styles.barLabel}>
            <span>{openSection.label}</span>
            {activeMilestone && ` · ${dateOf(activeMilestone)}`}
          </p>
        )}
      </div>
    </>
  )
}
