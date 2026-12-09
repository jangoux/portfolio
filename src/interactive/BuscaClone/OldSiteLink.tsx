import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { Icon } from './Icon'
import styles from './BuscaClone.module.css'

/** "Acessar site antigo": não leva a lugar nenhum, só mostra um balão triste por uns segundos. */
export function OldSiteLink({ ui }: { ui: Record<string, string> }) {
  const reduced = useReducedMotion()
  const [sad, setSad] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const sulk = () => {
    setSad(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setSad(false), 2800)
  }
  return (
    <span className={styles.oldSiteWrap}>
      <button type="button" className={styles.oldSite} onClick={sulk}>
        {ui.siteAntigo} <Icon name="external" size={14} />
      </button>
      <AnimatePresence>
        {sad && (
          <motion.span
            role="status"
            className={styles.sadBubble}
            initial={reduced ? false : { opacity: 0, y: 6, scale: 0.85, rotate: -4 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: -2 }}
            exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 420, damping: 18 }}
          >
            {ui.siteAntigoBalao}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  )
}
