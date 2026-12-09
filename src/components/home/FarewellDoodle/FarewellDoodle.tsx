import { useEffect, useId, useRef, useState } from 'react'
import { Photo, type PhotoProps } from '../../ui/Photo'
import styles from './FarewellDoodle.module.css'

export interface FarewellDoodleProps {
  title: string
  photo: Pick<PhotoProps, 'src' | 'alt' | 'placeholder'>
}

/** Rabisco solto: desce, dá duas voltas, ondula e aponta para a despedida. */
const LINE =
  'M150 0 C150 50 210 60 220 110 C230 160 170 190 140 165 C110 140 140 100 180 120 C230 145 220 220 150 240 C80 260 60 300 90 330 C120 360 170 340 160 310 C150 280 100 300 110 350 C120 400 190 400 180 450 C175 475 155 485 150 505'
const ARROW = 'M142 496 L150 508 L158 497'

/** Desenha a linha uma vez, quando ela entra na tela. */
export function FarewellDoodle({ title, photo }: FarewellDoodleProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [drawn, setDrawn] = useState(false)
  const maskId = `farewell-${useId().replace(/[^a-z0-9]/gi, '')}`

  useEffect(() => {
    const el = svgRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={styles.farewell} aria-label={title} data-drawn={drawn || undefined}>
      <svg ref={svgRef} className={styles.doodle} viewBox="0 0 300 520" fill="none" aria-hidden="true">
        <defs>
          {/* A máscara sólida revela o traço tracejado aos poucos */}
          <mask id={maskId} maskUnits="userSpaceOnUse" x="-20" y="-10" width="340" height="540">
            <path d={LINE} pathLength={1} className={styles.reveal} />
          </mask>
        </defs>
        <g mask={`url(#${maskId})`}>
          <path d={LINE} className={styles.line} />
        </g>
        <path d={ARROW} className={styles.arrow} />
      </svg>
      <p className={styles.title}>{title}</p>
      <div className={styles.photo}>
        <Photo {...photo} tone="inverse" shape="arch" height="var(--farewell-photo-height)" />
      </div>
    </section>
  )
}
