import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { inViewMargin, transition } from '../../../motion/presets'
import styles from './LayerStack.module.css'

export interface Layer {
  /** Nome curto da camada, ex.: "Fonte única". */
  title: string
  /** Como a camada é feita, ex.: "escrita à mão". */
  note?: string
  /** Peças da camada, cada uma vira uma etiqueta. */
  items: readonly string[]
}

export interface LayerStackProps {
  title: string
  layers: readonly Layer[]
  /** Índice da camada em destaque (opcional). */
  highlight?: number
  /** Número da primeira camada (padrão 0). */
  start?: number
}

/**
 * Arquitetura em camadas, de cima para baixo: número e nome à esquerda,
 * peças em etiquetas à direita, uma seta entre as camadas. Entram uma a uma, uma vez.
 */
export function LayerStack({ title, layers, highlight, start = 0 }: LayerStackProps) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const show = inView || reduced

  return (
    <figure ref={ref} className={styles.stack} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <ol className={styles.layers}>
        {layers.map((layer, i) => (
          <motion.li
            key={layer.title}
            className={styles.layer}
            data-highlight={i === highlight || undefined}
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={show ? { opacity: 1, y: 0 } : undefined}
            transition={{ ...transition.enter, delay: reduced ? 0 : i * 0.08 }}
          >
            <div className={styles.head}>
              <span className={styles.number}>{i + start}</span>
              <span className={styles.name}>
                {layer.title}
                {layer.note && <small className={styles.note}>{layer.note}</small>}
              </span>
            </div>
            <ul role="list" className={styles.items}>
              {layer.items.map((item) => (
                <li key={item} className={styles.item}>
                  {item}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </figure>
  )
}
