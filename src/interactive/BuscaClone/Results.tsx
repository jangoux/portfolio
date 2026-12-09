import { useState } from 'react'
import { Icon } from './Icon'
import { brDate, type BuscaClone, type CloneAto } from './types'
import styles from './BuscaClone.module.css'

interface ResultsProps {
  data: BuscaClone
  list: CloneAto[]
}

/** Resultados como no site: total, itens por página, ordenação, cards com ementa em caixa e paginação. */
export function Results({ data, list }: ResultsProps) {
  const { ui } = data
  const [perPage, setPerPage] = useState(5)
  const [page, setPage] = useState(0)
  const [order, setOrder] = useState<'desc' | 'asc'>('desc')
  const [saved, setSaved] = useState<string[]>([])
  const sorted = [...list].sort((a, b) => (order === 'desc' ? b.data.localeCompare(a.data) : a.data.localeCompare(b.data)))
  const pages = Math.max(1, Math.ceil(sorted.length / perPage))
  const current = Math.min(page, pages - 1)
  const shown = sorted.slice(current * perPage, current * perPage + perPage)

  return (
    <div className={styles.results}>
      <div className={styles.resultsBar}>
        <p className={styles.count} aria-live="polite">
          {ui.retornou} {list.length} {ui.resultadosPara} {ui.filtrosAplicados}
        </p>
        <div className={styles.sortBar}>
          <label>
            {ui.itensPagina}
            <select
              value={perPage}
              onChange={(e) => {
                setPerPage(Number(e.target.value))
                setPage(0)
              }}
            >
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
        {shown.map((a) => {
          const isSaved = saved.includes(a.id)
          return (
            <li key={a.id} className={styles.card}>
              <div className={styles.cardTop}>
                <button
                  type="button"
                  className={styles.save}
                  aria-pressed={isSaved}
                  aria-label={`${ui.salvar}: ${a.titulo}`}
                  onClick={() => setSaved((s) => (s.includes(a.id) ? s.filter((x) => x !== a.id) : [...s, a.id]))}
                >
                  <Icon name="bookmark" size={16} filled={isSaved} />
                </button>
                <span className={styles.cardTitle}>{a.titulo}</span>
                <span className={styles.open} aria-label={ui.abrir}>
                  <Icon name="external" size={15} />
                </span>
              </div>
              <span className={styles.cardMeta}>
                <span>
                  <Icon name="calendar" size={11} /> {brDate(a.data)}
                </span>
                <span>
                  <Icon name="folder" size={11} /> {a.subcategoria ? `${a.tipo} | ${a.subcategoria}` : a.tipo}
                </span>
              </span>
              <p className={styles.cardText}>{a.ementa}</p>
            </li>
          )
        })}
      </ul>

      {pages > 1 && (
        <nav className={styles.pager} aria-label="Paginação">
          <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)}>
            {ui.anterior}
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} type="button" aria-current={i === current ? 'page' : undefined} onClick={() => setPage(i)}>
              {i + 1}
            </button>
          ))}
          <button type="button" disabled={current === pages - 1} onClick={() => setPage(current + 1)}>
            {ui.mais}
          </button>
        </nav>
      )}
    </div>
  )
}
