import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { animate, useReducedMotion } from 'motion/react'
import styles from './PolaroidWall.module.css'

export interface PolaroidPhoto {
  src: string
  caption: string
  /** Posição no mural, em % da largura/altura do mural. */
  x: number
  y: number
  w: number
  rotate: number
  tape?: 'left' | 'center' | 'right'
  /** object-position da foto dentro do quadrado. */
  focus?: string
  z?: number
}

export interface PolaroidWallProps {
  photos: readonly PolaroidPhoto[]
  hint: string
  closeLabel: string
}

/** Mola com um leve "respiro" no fim, para a foto parecer saltar do mural. */
const GROW = { type: 'spring', stiffness: 170, damping: 22, mass: 0.9 } as const
const SHRINK = { type: 'spring', stiffness: 260, damping: 30 } as const

/** Onde a polaroid está e com que ângulo, relativo ao modal já centrado (FLIP). */
function flipFrom(trigger: HTMLElement, modal: HTMLElement, rotate: number) {
  // o slot não gira: a caixa dele é a da polaroid
  const from = (trigger.parentElement ?? trigger).getBoundingClientRect()
  // offset* ignora transform: é a posição final do modal
  const toW = modal.offsetWidth
  const toCx = modal.offsetLeft + toW / 2
  const toCy = modal.offsetTop + modal.offsetHeight / 2
  return {
    x: from.left + from.width / 2 - toCx,
    y: from.top + from.height / 2 - toCy,
    scale: from.width / toW,
    rotate,
  }
}

/** Mural de polaroids; cada foto cresce a partir de onde está até virar modal. */
export function PolaroidWall({ photos, hint, closeLabel }: PolaroidWallProps) {
  const [open, setOpen] = useState<number | null>(null)
  const [closing, setClosing] = useState(false)
  const triggers = useRef<(HTMLButtonElement | null)[]>([])
  const modalRef = useRef<HTMLDivElement>(null)
  const backdropRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()

  const current = open === null ? null : photos[open]

  // Abre: posiciona o modal em cima da polaroid antes de pintar e faz crescer
  useLayoutEffect(() => {
    if (open === null) return
    const modal = modalRef.current
    const trigger = triggers.current[open]
    const backdrop = backdropRef.current
    if (!modal || !trigger || !backdrop) return

    closeRef.current?.focus({ preventScroll: true })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    if (!reduced) {
      const f = flipFrom(trigger, modal, photos[open].rotate)
      animate(modal, { x: [f.x, 0], y: [f.y, 0], scale: [f.scale, 1], rotate: [f.rotate, 0] }, GROW)
      animate(backdrop, { opacity: [0, 1] }, { duration: 0.3 })
    }
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open, photos, reduced])

  const close = async () => {
    if (open === null || closing) return
    const i = open
    const modal = modalRef.current
    const trigger = triggers.current[i]
    const backdrop = backdropRef.current
    setClosing(true)
    if (!reduced && modal && trigger && backdrop) {
      const f = flipFrom(trigger, modal, photos[i].rotate)
      animate(backdrop, { opacity: 0 }, { duration: 0.25 })
      await animate(modal, { x: f.x, y: f.y, scale: f.scale, rotate: f.rotate }, SHRINK)
    }
    setOpen(null)
    setClosing(false)
    trigger?.focus({ preventScroll: true })
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.wall}>
        {photos.map((p, i) => {
          const pos = {
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.w}%`,
            zIndex: p.z ?? 1,
          } as CSSProperties
          return (
            <div key={p.src} className={styles.slot} style={pos}>
              <button
                ref={(el) => {
                  triggers.current[i] = el
                }}
                type="button"
                className={styles.trigger}
                style={{
                  rotate: `${p.rotate}deg`,
                  visibility: open === i ? 'hidden' : undefined,
                }}
                aria-label={p.caption}
                aria-haspopup="dialog"
                onClick={() => setOpen(i)}
              >
                <Frame photo={p} />
              </button>
            </div>
          )
        })}
      </div>
      <p className={styles.hint} aria-hidden="true">
        {hint}
      </p>

      {current &&
        createPortal(
          <div className={styles.overlay} onKeyDown={(e) => e.key === 'Escape' && close()}>
            <div ref={backdropRef} className={styles.backdrop} onClick={close} />
            <div
              ref={modalRef}
              role="dialog"
              aria-modal="true"
              aria-label={current.caption}
              className={styles.modal}
            >
              <Frame photo={current} large closing={closing} />
              <button
                ref={closeRef}
                type="button"
                className={`${styles.close} ${closing ? styles.fade : ''}`}
                aria-label={closeLabel}
                onClick={close}
              >
                ×
              </button>
            </div>
          </div>,
          document.body,
        )}
    </div>
  )
}

function Frame({
  photo,
  large,
  closing,
}: {
  photo: PolaroidPhoto
  large?: boolean
  closing?: boolean
}) {
  return (
    <span className={large ? `${styles.frame} ${styles.large}` : styles.frame}>
      {photo.tape && (
        <span className={`${styles.tape} ${styles[`tape-${photo.tape}`]}`} aria-hidden="true" />
      )}
      <span className={styles.photo}>
        <img
          src={photo.src}
          alt=""
          loading={large ? 'eager' : 'lazy'}
          style={{ objectPosition: photo.focus }}
          draggable={false}
        />
      </span>
      {large && (
        <span className={`${styles.caption} ${closing ? styles.fade : ''}`}>{photo.caption}</span>
      )}
    </span>
  )
}
