import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { finishGeoDetection, pendingGeoDetection } from '../i18n/geoSwitch'
import { swapLocaleInPath } from '../i18n/paths'

/** Aplica o idioma vindo do IP uma única vez, e só se o visitante ainda não interagiu. */
export function useGeoLocaleSwitch() {
  const navigate = useNavigate()

  useEffect(() => {
    const pending = pendingGeoDetection()
    if (!pending) return

    let cancelled = false
    const giveUp = () => {
      cancelled = true
      finishGeoDetection()
    }
    const events = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const
    events.forEach((e) => window.addEventListener(e, giveUp, { once: true, passive: true }))

    void pending.then((detected) => {
      if (cancelled) return
      finishGeoDetection()
      const path = window.location.hash.replace(/^#/, '') || '/'
      const current = path.split('/')[1]
      if (detected !== current) navigate(swapLocaleInPath(path, detected), { replace: true })
    })

    return () => {
      cancelled = true
      events.forEach((e) => window.removeEventListener(e, giveUp))
    }
  }, [navigate])
}
