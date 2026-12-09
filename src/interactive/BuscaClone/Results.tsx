import { useState } from 'react'
import { Icon } from './Icon'
import { brDate, type BuscaClone, type CloneAto } from './types'
import styles from './BuscaClone.module.css'

interface ResultsProps {
  data: BuscaClone
  list: CloneAto[]
  /** Etiquetas dos filtros em uso, ex.: "Ementa: divulga os dias…" */
  chips: { key: string; label: string; value: string }[]
  onRemoveChip: (key: string) => void
}

/** Lista de resultados no formato dos cards novos: salvar, título, data, tipo, PDF e ementa com "Ver mais". */
export function Results({ data, list, chips, onRemoveChip }: ResultsProps) {
  const { ui } = data
  const [perPage, setPerPage] = useState(25)
  const [order, setOrder] = useState<'desc' | 'asc'>('desc')
  const [saved, setSaved] = useState<string[]>([])
  const [open, setOpen] = useState<string[]>([])
  const sorted = [...list].sort((a, b) => (order === 'desc' ? b.data.localeCompare(a.data) : a.data.localeCompare(b.data)))
  const toggle = (xs: string[], id: string) => (xs.includes(id) ? xs.filter((x) => x !== id) : [...xs, id])

  return (
    <div className={styles.results}>
      <div className={styles.resultsBar}>
        <p className={styles.count} aria-live="polite">
          <strong>
            {list.length} {ui.resultados}:
          </strong>
          {chips.map((c) => (
            <button key={c.key} type="button" className={styles.chip} onClick={() => onRemoveChip(c.key)} title={ui.removerFiltro}>
              {c.label}: <b>{c.value}</b>
              <Icon name="close" size={12} />
            </button>
          ))}
        </p>
        <div className={styles.sortBar}>
          <label>
            {ui.itensPagina}
            <select value={perPage} onChange={(e) => setPerPage(Number(e.target.value))}>
              {[5, 10, 25].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            {ui.ordenacao}
            <select value={order} onChange={(e) => setOrder(e.target.value as 'desc' | 'asc')}>
              <option value="desc">{ui.recentes}</option>
              <option value="asc">{ui.antigos}</option>
            </select>
          </label>
        </div>
      </div>

      {list.length === 0 && <p className={styles.empty}>{ui.vazio}</p>}
      <ul role="list" className={styles.cards}>
        {sorted.slice(0, perPage).map((a) => {
          const isSaved = saved.includes(a.id)
          const isOpen = open.includes(a.id)
          const long = a.ementa.length > 190
          return (
            <li key={a.id} className={styles.card}>
              <button
                type="button"
                className={styles.save}
                aria-pressed={isSaved}
                aria-label={`${ui.salvar}: ${a.titulo}`}
                onClick={() => setSaved((s) => toggle(s, a.id))}
              >
                <Icon name="bookmark" size={18} filled={isSaved} />
              </button>
              <div className={styles.cardHead}>
                <span className={styles.cardTitle}>{a.titulo}</span>
                <span className={styles.cardMeta}>
                  <span>
                    <Icon name="calendar" size={13} /> {brDate(a.data)}
                  </span>
                  <span>
                    <Icon name="folder" size={13} /> {a.tipo}
                  </span>
                </span>
              </div>
              <span className={styles.pdf}>
                <Icon name="pdf" size={14} /> {ui.pdf}
              </span>
              <p className={styles.cardText}>
                {long && !isOpen ? `${a.ementa.slice(0, 190)}… ` : `${a.ementa} `}
                {long && (
                  <button type="button" className={styles.more} onClick={() => setOpen((o) => toggle(o, a.id))}>
                    {isOpen ? ui.verMenos : ui.verMais}
                  </button>
                )}
              </p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
