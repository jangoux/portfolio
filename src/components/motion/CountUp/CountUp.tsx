import { animate, useInView } from 'motion/react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocale } from '../../../hooks/useLocale'
import { useReducedMotion } from '../../../hooks/useReducedMotion'
import { ease, inViewMargin } from '../../../motion/presets'
import { VisuallyHidden } from '../../ui/VisuallyHidden'

export interface CountUpProps {
  /** Valor final, sem sinal (o sinal vai em `prefix`). */
  value: number
  /** Texto antes do número, ex.: "−". */
  prefix?: string
  /** Texto depois do número, ex.: "%". */
  suffix?: string
  /** Opções do Intl.NumberFormat (casas decimais etc.). */
  format?: Intl.NumberFormatOptions
  /** Segundos. Padrão 0.9, o teto das entradas. */
  duration?: number
  /** Segundos antes de começar. */
  delay?: number
  className?: string
  /** Avisado quando o número chega ao valor final. */
  onComplete?: () => void
}

/** Número que sobe de 0 até `value` na primeira vez em tela. O leitor de tela lê só o valor final. */
export function CountUp({ value, prefix = '', suffix = '', format, duration = 0.9, delay = 0, className, onComplete }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: inViewMargin })
  const reduced = useReducedMotion()
  const { locale } = useLocale()
  const nf = useMemo(() => new Intl.NumberFormat(locale, format), [locale, format])
  const [current, setCurrent] = useState(0)
  const done = useRef(false)

  useEffect(() => {
    if (!inView || done.current) return
    done.current = true
    if (reduced) {
      onComplete?.()
      return
    }
    const controls = animate(0, value, {
      duration,
      delay,
      ease: ease.enter,
      onUpdate: setCurrent,
      onComplete,
    })
    return () => controls.stop()
  }, [inView, reduced, value, duration, delay, onComplete])

  // Arredonda nas casas que o formato pede, para não piscar decimais
  const digits = format?.maximumFractionDigits ?? 0
  const shown = reduced ? value : Number(current.toFixed(digits))
  const final = `${prefix}${nf.format(value)}${suffix}`

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true">{`${prefix}${nf.format(shown)}${suffix}`}</span>
      <VisuallyHidden>{final}</VisuallyHidden>
    </span>
  )
}
