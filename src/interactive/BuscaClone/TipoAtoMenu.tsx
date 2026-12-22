import { useEffect, useRef, useState } from 'react'
import { Icon } from './Icon'
import { norm, tipoLabel, type BuscaClone } from './types'
import styles from './BuscaClone.module.css'

interface TipoAtoMenuProps {
  data: BuscaClone
  value: string
  onChange: (value: string) => void
}

/**
 * Seletor "Tipo de ato" do Modelo 3, como no site: campo de busca, chips por esfera
 * e lista agrupada com rádio; os tipos com subcategorias abrem pela setinha.
 * Valor: "Esfera|Tipo|Subcategoria".
 */
export function TipoAtoMenu({ data, value, onChange }: TipoAtoMenuProps) {
  const { ui, tiposMenu } = data
  const [open, setOpen] = useState(false)
  const [q, setQ] = useState('')
  const [esfera, setEsfera] = useState(ui.esferasFiltro[0])
  const [expanded, setExpanded] = useState<string[]>([])
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  const pick = (v: string) => {
    onChange(v)
    setOpen(false)
  }
  const toggle = (k: string) => setExpanded((x) => (x.includes(k) ? x.filter((y) => y !== k) : [...x, k]))
  const all = esfera === ui.esferasFiltro[0]
  const t = norm(q)

  return (
    <div ref={root} className={styles.tipoWrap}>
      <button
        type="button"
        className={styles.tipoTrigger}
        aria-haspopup="listbox"
        aria-expanded={open}
        data-filled={value ? '' : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        {value && <span className={styles.floatLabel}>{ui.tipoAto}</span>}
        <span className={styles.tipoValue}>{value ? tipoLabel(value) : ui.tipoAto}</span>
        <Icon name="chevron" size={16} />
      </button>

      {open && (
        <div className={styles.tipoPanel} role="dialog" aria-label={ui.tipoAto}>
          <input
            className={styles.tipoSearch}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={ui.buscarTipo}
            aria-label={ui.buscarTipo}
            // foco sem rolar a página (a demo abre o menu sozinha, fora da vista do leitor)
            ref={(el) => el?.focus({ preventScroll: true })}
          />
          <div className={styles.tipoChips}>
            {ui.esferasFiltro.map((e) => (
              <button key={e} type="button" aria-pressed={esfera === e} onClick={() => setEsfera(e)}>
                {e}
              </button>
            ))}
          </div>
          <div className={styles.tipoList} role="listbox" aria-label={ui.tipoAto}>
            {tiposMenu
              .filter((g) => all || g.esfera === esfera)
              .map((g) => {
                const tipos = g.tipos.filter(
                  ([tipo, subs]) => !t || norm(tipo).includes(t) || subs.some((s) => norm(s).includes(t)),
                )
                if (!tipos.length) return null
                return (
                  <div key={g.esfera}>
                    <p className={styles.tipoGroup}>{g.esfera.toUpperCase()}</p>
                    {tipos.map(([tipo, subs]) => {
                      const key = `${g.esfera}|${tipo}`
                      const v = `${g.esfera}|${tipo}|`
                      const isOpen = expanded.includes(key) || (!!t && subs.some((s) => norm(s).includes(t)))
                      return (
                        <div key={key}>
                          <div className={styles.tipoRow}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={value === v}
                              className={styles.tipoOption}
                              onClick={() => pick(v)}
                            >
                              <span className={styles.radio} data-on={value === v || undefined} />
                              {tipo}
                            </button>
                            {subs.length > 0 && (
                              <button
                                type="button"
                                className={styles.caret}
                                aria-expanded={isOpen}
                                aria-label={tipo}
                                onClick={() => toggle(key)}
                              >
                                ▾
                              </button>
                            )}
                          </div>
                          {isOpen &&
                            subs
                              .filter((s) => !t || norm(s).includes(t) || norm(tipo).includes(t))
                              .map((s) => {
                                const sv = `${g.esfera}|${tipo}|${s}`
                                return (
                                  <button
                                    key={s}
                                    type="button"
                                    role="option"
                                    aria-selected={value === sv}
                                    className={styles.tipoOption}
                                    data-sub
                                    onClick={() => pick(sv)}
                                  >
                                    <span className={styles.radio} data-on={value === sv || undefined} />
                                    {s}
                                  </button>
                                )
                              })}
                        </div>
                      )
                    })}
                  </div>
                )
              })}
          </div>
        </div>
      )}
    </div>
  )
}
