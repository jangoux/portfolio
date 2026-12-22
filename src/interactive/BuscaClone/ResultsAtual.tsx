import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from './Icon'
import { FindBar, type FindFields } from './FindBar'
import { brDate, filterChips, type BuscaClone, type CloneAto, type Filters } from './types'
import styles from './ResultsAtual.module.css'

interface ResultsAtualProps {
  data: BuscaClone
  list: CloneAto[]
  filters: Filters
  /** Abre já com o Ctrl+F do site aberto (na seção que conta o Ctrl+F). */
  findOpen?: boolean
  perPage?: number
  /** Favoritos controlados de fora (para ligar o card à lista "Meus Favoritos"). */
  saved?: string[]
  onToggleSave?: (id: string) => void
  /** Clique na epígrafe: abre o ato. */
  onOpen?: (ato: CloneAto) => void
}

const CHIPS_VISIBLE = 3

/** Ícone de PDF como o do site: folha com "PDF" escrito, outra atrás. */
function PdfIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z" />
    </svg>
  )
}

type Hit = { ato: number; field: 'titulo' | 'ementa'; at: number }

/** Todas as ocorrências do termo, ato por ato, na ordem em que aparecem na lista. */
function findHits(atos: CloneAto[], term: string, fields: FindFields): Hit[] {
  const q = term.trim().toLowerCase()
  if (!q) return []
  const hits: Hit[] = []
  atos.forEach((a, i) => {
    for (const field of ['titulo', 'ementa'] as const) {
      if (field === 'titulo' ? !fields.epigrafe : !fields.ementa) continue
      const text = a[field].toLowerCase()
      for (let at = text.indexOf(q); at !== -1; at = text.indexOf(q, at + q.length)) hits.push({ ato: i, field, at })
    }
  })
  return hits
}

/** Pinta as ocorrências de amarelo; a atual, mais forte. */
function marked(text: string, len: number, hits: Hit[], current: Hit | undefined): ReactNode {
  if (!hits.length) return text
  const out: ReactNode[] = []
  let from = 0
  for (const h of hits) {
    out.push(text.slice(from, h.at))
    out.push(
      <mark key={h.at} className={styles.hit} data-current={h === current || undefined}>
        {text.slice(h.at, h.at + len)}
      </mark>,
    )
    from = h.at + len
  }
  out.push(text.slice(from))
  return out
}

const EMENTA_LIMIT = 150
const EMENTA_CUT = 120

/**
 * Ementa longa recolhida com "ver mais" no fim do próprio texto (e "ver menos" ao abrir).
 * Se o Ctrl+F achar o termo nela (`force`), ela se abre sozinha.
 */
function Ementa({ text, children, force, more, less }: { text: string; children: ReactNode; force: boolean; more: string; less: string }) {
  // null: segue o Ctrl+F; true/false: o visitante abriu ou fechou na mão
  const [open, setOpen] = useState<boolean | null>(null)
  // O Ctrl+F achou o termo: mostra recolhida por um instante e abre sozinha, para dar pra ver
  const [auto, setAuto] = useState(false)
  useEffect(() => {
    const id = window.setTimeout(() => setAuto(force), force ? 900 : 0)
    return () => window.clearTimeout(id)
  }, [force])
  const long = text.length > EMENTA_LIMIT
  const expanded = !long || (open ?? (force && auto))
  const cut = text.lastIndexOf(' ', EMENTA_CUT)
  return (
    <p className={styles.ementa} data-auto-open={force && auto && open === null ? '' : undefined}>
      {expanded ? children : `${text.slice(0, cut)}… `}
      {long && (
        <>
          {expanded && ' '}
          <button
            type="button"
            className={styles.moreInline}
            data-pending={force && !expanded ? '' : undefined}
            aria-expanded={expanded}
            onClick={() => setOpen(!expanded)}
          >
            {expanded ? less : more}
          </button>
        </>
      )}
    </p>
  )
}

/**
 * Resultados como estão no ar hoje: total com as etiquetas dos filtros (e "+N" para o resto),
 * cards com epígrafe, PDF e ementa ao lado, paginação numerada e o Ctrl+F do próprio site,
 * que procura em todas as páginas e pula para a página da ocorrência.
 */
export function ResultsAtual({ data, list, filters, findOpen = false, perPage: initialPerPage = 10, saved: savedProp, onToggleSave, onOpen }: ResultsAtualProps) {
  const { ui } = data
  const [perPage, setPerPage] = useState(initialPerPage)
  const [page, setPage] = useState(0)
  const [order, setOrder] = useState<'rel' | 'desc' | 'asc'>('rel')
  const [savedLocal, setSavedLocal] = useState<string[]>([])
  const saved = savedProp ?? savedLocal
  const toggleSave = (id: string) =>
    onToggleSave ? onToggleSave(id) : setSavedLocal((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))

  const [find, setFind] = useState(findOpen)
  const [term, setTerm] = useState('')
  const [fields, setFields] = useState<FindFields>({ epigrafe: true, ementa: true })
  const [hitIndex, setHitIndex] = useState(0)
  const hover = useRef(false)
  const root = useRef<HTMLDivElement>(null)

  const sorted = order === 'rel' ? list : [...list].sort((a, b) => (order === 'desc' ? b.data.localeCompare(a.data) : a.data.localeCompare(b.data)))
  const pages = Math.max(1, Math.ceil(sorted.length / perPage))
  const hits = find ? findHits(sorted, term, fields) : []
  const current = hits.length ? hits[Math.min(hitIndex, hits.length - 1)] : undefined
  // A página segue a ocorrência atual: é assim que o Ctrl+F "pula" de página
  const shownPage = current ? Math.floor(current.ato / perPage) : Math.min(page, pages - 1)
  const shown = sorted.slice(shownPage * perPage, shownPage * perPage + perPage)
  const chips = filterChips(filters, ui)
  const [moreOpen, setMoreOpen] = useState(false)
  const visibleChips = chips.slice(0, CHIPS_VISIBLE)
  const hiddenChips = chips.slice(CHIPS_VISIBLE)

  // Ctrl+F (ou ⌘F) com o mouse ou o foco nos resultados abre o localizador do site
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'f') return
      const inside = root.current?.contains(e.target as Node) || root.current?.contains(document.activeElement)
      if (!hover.current && !inside) return
      e.preventDefault()
      setFind(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // Dentro de uma janela recortada ([data-scroll-viewport]), rola só a janela até a ocorrência atual
  const currentKey = current ? `${current.ato}-${current.field}-${current.at}-${shownPage}` : ''
  useEffect(() => {
    if (!currentKey) return
    const id = requestAnimationFrame(() => {
      const mark = root.current?.querySelector('mark[data-current]')
      const viewport = root.current?.closest('[data-scroll-viewport]')
      if (!mark || !viewport) return
      const m = mark.getBoundingClientRect()
      const v = viewport.getBoundingClientRect()
      viewport.scrollTo({ top: viewport.scrollTop + m.top - v.top - v.height / 2, behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(id)
  }, [currentKey])

  const goTo = (i: number) => {
    if (!hits.length) return
    const next = (i + hits.length) % hits.length
    setHitIndex(next)
    setPage(Math.floor(hits[next].ato / perPage))
  }

  return (
    <div
      ref={root}
      data-results
      className={styles.results}
      onPointerEnter={() => (hover.current = true)}
      onPointerLeave={() => (hover.current = false)}
    >
      {find && (
        <FindBar
          ui={ui}
          term={term}
          onTerm={(t) => {
            setTerm(t)
            setHitIndex(0)
          }}
          fields={fields}
          onFields={(f) => {
            setFields(f)
            setHitIndex(0)
          }}
          page={shownPage + 1}
          pages={pages}
          count={hits.length}
          index={current ? hits.indexOf(current) + 1 : 0}
          onPrev={() => goTo(hitIndex - 1)}
          onNext={() => goTo(hitIndex + 1)}
          onClose={() => {
            setFind(false)
            setTerm('')
          }}
        />
      )}

      <div className={styles.bar}>
        <div className={styles.summary} aria-live="polite">
          <b className={styles.count}>
            {list.length} {ui.resultadosDois}
          </b>
          {visibleChips.map(([k, v]) => (
            <span key={k} className={styles.chip}>
              {k}: <b>{v}</b>
            </span>
          ))}
          {hiddenChips.length > 0 && (
            <span className={styles.moreWrap}>
              <button type="button" data-more-chips className={styles.chip} aria-expanded={moreOpen} onClick={() => setMoreOpen(!moreOpen)}>
                +{hiddenChips.length}
              </button>
              {moreOpen && (
                <span className={styles.morePop} role="dialog">
                  {hiddenChips.map(([k, v]) => (
                    <span key={k} className={styles.chip}>
                      {k}: <b>{v}</b>
                    </span>
                  ))}
                </span>
              )}
            </span>
          )}
        </div>
        <div className={styles.sort}>
          <label>
            {ui.itensPagina}
            <span className={styles.select}>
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
            </span>
          </label>
          <label>
            {ui.ordenacao}
            <span className={styles.select}>
              <select value={order} onChange={(e) => setOrder(e.target.value as typeof order)}>
                <option value="rel">{ui.relevancia}</option>
                <option value="desc">{ui.recentes}</option>
                <option value="asc">{ui.antigos}</option>
              </select>
            </span>
          </label>
        </div>
      </div>

      {list.length === 0 && <p className={styles.empty}>{ui.vazio}</p>}
      <ul role="list" className={styles.cards}>
        {shown.map((a, i) => {
          const idx = shownPage * perPage + i
          const isSaved = saved.includes(a.id)
          const mine = (field: Hit['field']) => hits.filter((h) => h.ato === idx && h.field === field)
          const len = term.trim().length
          return (
            <li key={a.id} className={styles.card}>
              <button
                type="button"
                className={styles.save}
                aria-pressed={isSaved}
                aria-label={`${ui.salvar}: ${a.titulo}`}
                onClick={() => toggleSave(a.id)}
              >
                <Icon name="bookmark" size={20} filled={isSaved} />
              </button>
              <div className={styles.head}>
                <button type="button" data-ato-title className={styles.title} onClick={() => onOpen?.(a)}>
                  {marked(a.titulo, len, mine('titulo'), current)}
                </button>
                <span className={styles.meta}>
                  <span>
                    <Icon name="calendar" size={12} /> {brDate(a.data)}
                  </span>
                  <span>
                    <Icon name="folder" size={12} filled /> {a.subcategoria ? `${a.tipo} | ${a.subcategoria}` : a.tipo}
                  </span>
                  {a.situacao === ui.alterado && <span className={styles.status}>{ui.alterado}</span>}
                </span>
              </div>
              <span className={styles.pdf}>
                <PdfIcon /> {ui.pdf}
              </span>
              <Ementa text={a.ementa} force={mine('ementa').length > 0} more={ui.verMaisEmenta} less={ui.verMenosEmenta}>
                {marked(a.ementa, len, mine('ementa'), current)}
              </Ementa>
            </li>
          )
        })}
      </ul>

      {pages > 1 && (
        <nav className={styles.pager} aria-label="Paginação">
          <button type="button" disabled={shownPage === 0} onClick={() => setPage(shownPage - 1)}>
            {ui.anterior}
          </button>
          {Array.from({ length: pages }, (_, i) => (
            <Fragment key={i}>
              <button type="button" aria-current={i === shownPage ? 'page' : undefined} onClick={() => setPage(i)}>
                {i + 1}
              </button>
            </Fragment>
          ))}
          <button type="button" data-next disabled={shownPage === pages - 1} onClick={() => setPage(shownPage + 1)}>
            {ui.proxima}
          </button>
        </nav>
      )}
    </div>
  )
}
