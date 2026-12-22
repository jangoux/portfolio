import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import { Icon } from './Icon'
import { ResultsAtual } from './ResultsAtual'
import { DateField } from './DateField'
import { AtoView } from './AtoView'
import { ResultsSkeleton, SearchButton } from './Loading'
import { TipoAtoMenu } from './TipoAtoMenu'
import { OldSiteLink } from './OldSiteLink'
import { HomeTabs } from './HomeTabs'
import { applyFilters, emptyFilters, type BuscaClone, type CloneAto, type Filters } from './types'
import styles from './BuscaClone.module.css'

export interface BuscaModeloProps {
  data: BuscaClone
  /** Foco no painel de busca: o resto da home aparece desfocado e sem clique (os resultados ainda aparecem ao buscar). */
  searchOnly?: boolean
}

export interface BuscaModelo3Props extends BuscaModeloProps {
  /** Já abre nos resultados destes filtros. */
  initialFilters?: Filters
  /** Abre os resultados com o Ctrl+F do site aberto. */
  findOpen?: boolean
}

/**
 * Modelo 3: a home atual do Busca Legislação (menu "Tipo de ato", destaques, categorias e
 * últimas publicações) e a página de resultados, como estão no ar.
 */
export function BuscaModelo3({ data, searchOnly = false, initialFilters, findOpen = false }: BuscaModelo3Props) {
  const { ui, atos } = data
  const reduced = useReducedMotion()
  const [draft, setDraft] = useState<Filters>(initialFilters ?? emptyFilters)
  const [applied, setApplied] = useState<Filters | null>(initialFilters ?? null)
  const set = (k: keyof Filters) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))
  // Busca "de mentira" com um respiro: spinner no botão e esqueleto nos resultados
  const [loading, setLoading] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  // Ato aberto pela epígrafe: a tela troca para a visualização do ato
  const [ato, setAto] = useState<CloneAto | null>(null)
  // Favoritos da sessão: o marcador no resultado ou no ato; aparecem em "Meus Favoritos", no topo dos Destaques
  const [favs, setFavs] = useState<string[]>([])
  const toggleFav = (id: string) => setFavs((f) => (f.includes(id) ? f.filter((x) => x !== id) : [id, ...f]))
  const openAto = (a: CloneAto) => {
    setAto(a)
    // a tela do ato começa do topo, mesmo dentro de uma janela recortada
    root.current?.closest('[data-scroll-viewport]')?.scrollTo({ top: 0 })
  }
  const search = (f: Filters) => {
    setDraft(f)
    setApplied(f)
    // os resultados começam do topo, mesmo dentro de uma janela recortada
    root.current?.closest('[data-scroll-viewport]')?.scrollTo({ top: 0 })
    if (reduced) return
    setLoading(true)
    window.setTimeout(() => setLoading(false), 650)
  }
  const fade = {
    initial: reduced ? false : { opacity: 0, y: 8 },
    animate: { opacity: 1, y: 0 },
    exit: reduced ? undefined : { opacity: 0 },
    transition: { duration: 0.2, ease: ease.enter },
  } as const

  if (ato) {
    return (
      <div ref={root} className={styles.page} lang="pt-BR">
        <AtoView
          data={data}
          ato={ato}
          saved={favs.includes(ato.id)}
          onToggleSave={() => toggleFav(ato.id)}
          onBack={() => setAto(null)}
          onHome={() => {
            setAto(null)
            setApplied(null)
            setDraft(emptyFilters)
          }}
        />
      </div>
    )
  }

  return (
    <div ref={root} className={styles.page} data-search-only={searchOnly || undefined} lang="pt-BR">
      {applied && (
        <p className={styles.crumbs}>
          <b>{ui.resultadosMigalha}</b>
        </p>
      )}
      <div className={styles.titleRow}>
        {applied && (
          <button type="button" className={styles.backLink} onClick={() => setApplied(null)}>
            <Icon name="back" size={16} /> {ui.voltar}
          </button>
        )}
        <div className={styles.titleBlock}>
          <h4 className={styles.title}>{ui.titulo}</h4>
          {!applied && (
            <p className={styles.links}>
              <span>{ui.sobreLink}</span>
              <span aria-hidden="true">|</span>
              <span>{ui.outrosLink}</span>
              <span aria-hidden="true">|</span>
              <OldSiteLink ui={ui} />
            </p>
          )}
        </div>
      </div>

      <form
        className={styles.panel}
        onSubmit={(e) => {
          e.preventDefault()
          search(draft)
        }}
      >
        <p className={styles.tip}>
          <Icon name="info" size={14} /> {ui.dica}
        </p>
        <div className={styles.grid5}>
          <div className={styles.group}>
            <TipoAtoMenu data={data} value={draft.tipo} onChange={(v) => setDraft((d) => ({ ...d, tipo: v }))} />
            <label className={styles.field}>
              <span className={styles.srOnly}>{ui.numeroAto}</span>
              <input value={draft.numero} onChange={set('numero')} placeholder={ui.numeroAto} />
            </label>
            <label className={styles.field}>
              <span className={styles.srOnly}>{ui.ano}</span>
              <input value={draft.ano} onChange={set('ano')} placeholder={ui.ano} inputMode="numeric" />
            </label>
          </div>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.ementa}</span>
            <input value={draft.ementa} onChange={set('ementa')} placeholder={ui.ementa} />
          </label>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.texto}</span>
            <input value={draft.texto} onChange={set('texto')} placeholder={ui.texto} />
          </label>
          <label className={styles.field} data-select data-empty={draft.situacao ? undefined : ''}>
            <span className={styles.srOnly}>{ui.situacao}</span>
            <select value={draft.situacao} onChange={set('situacao')}>
              <option value="">{ui.situacaoPlaceholder}</option>
              {ui.situacoes.map((s) => (
                <option key={s} value={s === 'Todas' ? 'Todas' : s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <DateField value={draft.inicio} onChange={set('inicio')} label={ui.periodoInicio} />
          <DateField value={draft.fim} onChange={set('fim')} label={ui.periodoFim} />
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.clear}
              onClick={() => {
                setDraft(emptyFilters)
                setApplied(null)
              }}
            >
              {ui.limpar}
            </button>
            <SearchButton label={ui.buscar} loading={loading} />
          </div>
        </div>
      </form>

      <AnimatePresence mode="wait" initial={false}>
        {applied ? (
          <motion.div key="results" {...fade}>
            <div className={styles.divider} />
            {loading ? <ResultsSkeleton /> : <ResultsAtual data={data} list={applyFilters(atos, applied)} filters={applied} findOpen={findOpen} onOpen={openAto} saved={favs} onToggleSave={toggleFav} />}
          </motion.div>
        ) : (
          <motion.div key="home" className={searchOnly ? styles.outOfFocus : undefined} inert={searchOnly} aria-hidden={searchOnly || undefined} {...fade}>
            <HomeTabs data={data} onSearch={search} favoritos={atos.filter((a) => favs.includes(a.id)).map((a) => a.titulo)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
