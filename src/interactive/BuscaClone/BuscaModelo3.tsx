import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import { Icon } from './Icon'
import { Results } from './Results'
import { ResultsSkeleton, SearchButton } from './Loading'
import { TipoAtoMenu } from './TipoAtoMenu'
import { OldSiteLink } from './OldSiteLink'
import { applyFilters, emptyFilters, type BuscaClone, type Filters } from './types'
import styles from './BuscaClone.module.css'

export interface BuscaModeloProps {
  data: BuscaClone
  /** Foco no painel de busca: o resto da home aparece desfocado e sem clique (os resultados ainda aparecem ao buscar). */
  searchOnly?: boolean
}

/**
 * Modelo 3: a home atual do Busca Legislação (menu "Tipo de ato", destaques, categorias e
 * últimas publicações) e a página de resultados, como estão no ar.
 */
export function BuscaModelo3({ data, searchOnly = false }: BuscaModeloProps) {
  const { ui, atos } = data
  const reduced = useReducedMotion()
  const [draft, setDraft] = useState<Filters>(emptyFilters)
  const [applied, setApplied] = useState<Filters | null>(null)
  const [tab, setTab] = useState(0)
  const [more, setMore] = useState<string[]>([])
  const set = (k: keyof Filters) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))
  // Busca "de mentira" com um respiro: spinner no botão e esqueleto nos resultados
  const [loading, setLoading] = useState(false)
  const search = (f: Filters) => {
    setDraft(f)
    setApplied(f)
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

  return (
    <div className={styles.page} data-search-only={searchOnly || undefined} lang="pt-BR">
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
        <div className={styles.row3}>
          <div className={styles.group}>
            <TipoAtoMenu data={data} value={draft.tipo} onChange={(v) => setDraft((d) => ({ ...d, tipo: v }))} />
            <label className={styles.field}>
              <span className={styles.srOnly}>{ui.numeroAto}</span>
              <input value={draft.numero} onChange={set('numero')} placeholder={ui.numeroAto} />
            </label>
            <label className={styles.field} data-float>
              <span className={styles.floatLabel}>{ui.ano}</span>
              <input value={draft.ano} onChange={set('ano')} placeholder={ui.anoEx} inputMode="numeric" />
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
        </div>
        <div className={styles.row3}>
          <label className={styles.field} data-float data-select>
            <span className={styles.floatLabel}>{ui.situacao}</span>
            <select value={draft.situacao} onChange={set('situacao')}>
              {ui.situacoes.map((s) => (
                <option key={s} value={s === 'Todas' ? '' : s}>
                  {s}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field} data-date>
            <input type="date" value={draft.inicio} onChange={set('inicio')} aria-label={ui.periodoInicio} />
          </label>
          <label className={styles.field} data-date>
            <input type="date" value={draft.fim} onChange={set('fim')} aria-label={ui.periodoFim} />
          </label>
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
            {loading ? <ResultsSkeleton /> : <Results data={data} list={applyFilters(atos, applied)} />}
          </motion.div>
        ) : (
          <motion.div key="home" className={searchOnly ? styles.outOfFocus : undefined} inert={searchOnly} aria-hidden={searchOnly || undefined} {...fade}>
            <div className={styles.tabs} role="tablist">
              {ui.abas3.map((a, i) => (
                <button key={a} type="button" role="tab" aria-selected={tab === i} className={styles.tab} onClick={() => setTab(i)}>
                  {a}
                </button>
              ))}
            </div>

            <div role="tabpanel">
              {tab === 0 && (
                <ul role="list" className={styles.highlightGrid}>
                  {data.destaquesGrupos.map((g) => {
                    const isMore = more.includes(g.titulo)
                    return (
                      <li key={g.titulo} className={styles.hlGroup}>
                        <p className={styles.hlTitle}>
                          {g.titulo} <span>({g.total})</span>
                        </p>
                        <ul role="list" className={styles.hlList}>
                          {g.itens.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                        <button
                          type="button"
                          className={styles.hlMore}
                          aria-expanded={isMore}
                          onClick={() => setMore((m) => (isMore ? m.filter((x) => x !== g.titulo) : [...m, g.titulo]))}
                        >
                          {isMore ? ui.verMenosItens : `${ui.verMaisItens} (${g.total - g.itens.length} ${ui.itens})`}{' '}
                          <Icon name="chevron" size={14} />
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
              {tab === 1 &&
                data.esferas3.map((e) => (
                  <div key={e.nome} className={styles.sphere}>
                    <p className={styles.sphereName} data-color={e.cor}>
                      {e.nome}
                    </p>
                    <ul role="list" className={styles.catGrid}>
                      {e.itens.map(([nome, icon]) => (
                        <li key={nome + icon}>
                          <button
                            type="button"
                            className={styles.cat}
                            onClick={() =>
                              search({ ...emptyFilters, tipo: `${e.nome === 'CGIBS' ? 'CGIBS' : e.nome[0] + e.nome.slice(1).toLowerCase()}|${nome}|` })
                            }
                          >
                            <span className={styles.catIcon}>
                              <Icon name={icon} size={18} />
                            </span>
                            <span className={styles.catName}>{nome}</span>
                            <Icon name="chevronRight" size={16} />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              {tab === 2 && (
                <>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>{ui.colData}</th>
                        <th>{ui.colAto}</th>
                        <th>{ui.colEsfera}</th>
                        <th>{ui.colTipo}</th>
                        <th>{ui.colSub}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.ultimas.map(([d, ato, esf, tipo, sub]) => (
                        <tr key={ato}>
                          <td>{d}</td>
                          <td className={styles.tableLink}>{ato}</td>
                          <td>{esf}</td>
                          <td>{tipo}</td>
                          <td>{sub}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <p className={styles.seeAll}>
                    <span>{ui.verTodas}</span>
                  </p>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
