import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import { transition } from '../../../motion/presets'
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

const dateOf = (m: TimelineMilestone) => (m.aproximada ? `~ ${m.data}` : m.data)

/**
 * Índice + timeline flutuantes. Coluna fixa no desktop, barra fina no topo no celular.
 * A seção em tela abre e mostra seus marcos; o marco cuja seção já foi alcançada fica em pêssego.
 */
export function CaseTimeline({ milestones, label, containerId }: CaseTimelineProps) {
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
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const pct = `${Math.round(progress * 100)}%`
  const openSection = sections.find((s) => s.id === currentSection)
  const activeMilestone =
    openSection?.milestones.find((m) => sectionId(m.secao) === currentTarget) ?? openSection?.milestones[0]

  return (
    <>
      <nav className={styles.nav} aria-label={label}>
        <p className={styles.heading}>{label}</p>
        <ol role="list" className={styles.list} style={{ '--fill': pct } as React.CSSProperties}>
          {sections.map((s) => {
            const open = s.id === currentSection
            return (
              <li key={s.id} className={styles.section} data-current={open || undefined}>
                <a
                  href={`#${s.id}`}
                  onClick={go(s.id)}
                  aria-current={open ? 'location' : undefined}
                  className={styles.sectionLink}
                >
                  <span>{s.label}</span>
                  {!open && s.milestones.length > 0 && (
                    <span className={styles.dates}>{s.milestones.map(dateOf).join(' · ')}</span>
                  )}
                </a>
                <AnimatePresence initial={false}>
                  {open && s.milestones.length > 0 && (
                    <motion.ol
                      role="list"
                      className={styles.milestones}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={transition.ui}
                    >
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
                    </motion.ol>
                  )}
                </AnimatePresence>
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
