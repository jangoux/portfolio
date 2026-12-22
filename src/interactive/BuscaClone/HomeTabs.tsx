import { useState } from 'react'
import { Icon } from './Icon'
import { FavoritosGroup } from './FavoritosGroup'
import { scrollIntoViewport } from './scrollViewport'
import { emptyFilters, type BuscaClone, type Filters } from './types'
import styles from './BuscaClone.module.css'

/** As abas da home como estão no ar: Destaques, Categorias e Últimas publicações. */
export function HomeTabs({ data, onSearch, favoritos = [] }: { data: BuscaClone; onSearch?: (f: Filters) => void; favoritos?: string[] }) {
  const { ui } = data
  const [tab, setTab] = useState(0)
  const [more, setMore] = useState<string[]>([])
  // Categoria com o balão de subcategorias aberto ("Esfera|Tipo")
  const [pop, setPop] = useState<string | null>(null)
  const search = (f: Filters) => onSearch?.(f)
  return (
    <>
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
              {favoritos.length > 0 && (
                <li className={styles.hlGroup}>
                  <FavoritosGroup ui={ui} itens={favoritos} />
                </li>
              )}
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
                  {g.total > g.itens.length && (
                    <button
                      type="button"
                      className={styles.hlMore}
                      aria-expanded={isMore}
                      onClick={() => setMore((m) => (isMore ? m.filter((x) => x !== g.titulo) : [...m, g.titulo]))}
                    >
                      {isMore ? ui.verMenosItens : `${ui.verMaisItens} (${g.total - g.itens.length} ${ui.itens})`}{' '}
                      <Icon name="chevron" size={14} />
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        )}
        {tab === 1 &&
          data.esferas3.map((e) => {
            const esfera = e.nome === 'CGIBS' ? 'CGIBS' : e.nome[0] + e.nome.slice(1).toLowerCase()
            const tipos = data.tiposMenu.find((m) => m.esfera === esfera)?.tipos ?? []
            return (
              <div key={e.nome} className={styles.sphere} data-esfera={e.nome}>
                <p className={styles.sphereName} data-color={e.cor}>
                  {e.nome}
                </p>
                <ul role="list" className={styles.catGrid}>
                  {e.itens.map(([nome, icon]) => {
                    const subs = tipos.find(([t]) => t === nome)?.[1] ?? []
                    const key = `${esfera}|${nome}`
                    const isOpen = pop === key
                    return (
                      <li key={nome + icon} className={styles.catItem}>
                        <button
                          type="button"
                          data-cat
                          className={styles.cat}
                          aria-expanded={subs.length ? isOpen : undefined}
                          onClick={(ev) => {
                            // Com subcategorias: abre o balão (como um diretório); sem: busca direto
                            if (!subs.length) return search({ ...emptyFilters, tipo: `${esfera}|${nome}|` })
                            setPop(isOpen ? null : key)
                            const li = ev.currentTarget.parentElement
                            requestAnimationFrame(() => scrollIntoViewport(li?.querySelector('[data-cat-pop]')))
                          }}
                        >
                          <span className={styles.catIcon}>
                            <Icon name={icon} size={18} />
                          </span>
                          <span className={styles.catName}>{nome}</span>
                          <Icon name={subs.length ? 'chevron' : 'chevronRight'} size={16} />
                        </button>
                        {isOpen && (
                          <div className={styles.catPop} data-cat-pop role="dialog" aria-label={nome}>
                            <button type="button" data-cat-sub className={styles.catSub} onClick={() => search({ ...emptyFilters, tipo: `${esfera}|${nome}|` })}>
                              {ui.todas}
                            </button>
                            {subs.map((sub) => (
                              <button
                                key={sub}
                                type="button"
                                data-cat-sub
                                className={styles.catSub}
                                onClick={() => search({ ...emptyFilters, tipo: `${esfera}|${nome}|${sub}` })}
                              >
                                {sub}
                              </button>
                            ))}
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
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
    </>
  )
}
