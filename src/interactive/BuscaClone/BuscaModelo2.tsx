import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import { Icon } from './Icon'
import { Results } from './Results'
import { applyFilters, emptyFilters, type Filters } from './types'
import type { BuscaModeloProps } from './BuscaModelo3'
import styles from './BuscaClone.module.css'

/**
 * Modelo 2: a home com o formulário no estilo da PGE-PA (categoria, nº, ano, ementa e texto),
 * busca avançada recolhida e as abas de destaque, categorias, outros sites e sobre.
 */
export function BuscaModelo2({ data }: BuscaModeloProps) {
  const { ui, atos, esferas } = data
  const reduced = useReducedMotion()
  const [draft, setDraft] = useState<Filters>(emptyFilters)
  const categorias = [...new Set(esferas.flatMap((e) => e.itens.map(([n]) => n)))]
  // Subcategorias da categoria escolhida (ou todas, sem categoria)
  const subcategorias = [
    ...new Set(atos.filter((a) => !draft.tipo || a.tipo === draft.tipo).map((a) => a.subcategoria).filter(Boolean)),
  ]
  const [applied, setApplied] = useState<Filters | null>(null)
  const [advanced, setAdvanced] = useState(false)
  const [tab, setTab] = useState(1)
  // "Acessar site antigo" não leva a lugar nenhum: só um balão triste por uns segundos
  const [sad, setSad] = useState(false)
  const sadTimer = useRef(0)
  const sulk = () => {
    setSad(true)
    window.clearTimeout(sadTimer.current)
    sadTimer.current = window.setTimeout(() => setSad(false), 2800)
  }
  useEffect(() => () => window.clearTimeout(sadTimer.current), [])
  const set = (k: keyof Filters) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))
  const search = (f: Filters) => {
    setDraft(f)
    setApplied(f)
  }

  const labels: Partial<Record<keyof Filters, string>> = {
    tipo: ui.categoria,
    subcategoria: ui.subcategoria,
    numero: ui.numero,
    ano: ui.ano,
    ementa: ui.ementa,
    texto: ui.texto,
    situacao: ui.situacao,
  }
  const chips = applied
    ? (Object.keys(labels) as (keyof Filters)[])
        .filter((k) => applied[k])
        .map((k) => ({ key: k, label: labels[k] ?? k, value: applied[k].length > 18 ? `${applied[k].slice(0, 18)}…` : applied[k] }))
    : []
  const destaques = data.destaques.map((id) => atos.find((a) => a.id === id)).filter((a) => !!a)

  return (
    <div className={styles.page} lang="pt-BR">
      <p className={styles.crumbs}>
        <span className={styles.crumbLink}>{ui.inicio}</span>
        {applied && (
          <>
            {' / '}
            <b>{ui.resultadosMigalha}</b>
          </>
        )}
      </p>
      <div className={styles.titleRow}>
        {applied && (
          <button type="button" className={styles.backLink} onClick={() => setApplied(null)}>
            <Icon name="back" size={16} /> {ui.voltar}
          </button>
        )}
        <div className={styles.titleBlock}>
          <h4 className={styles.title}>{ui.titulo}</h4>
          {!applied && <p className={styles.subtitle}>{ui.subtitulo}</p>}
        </div>
        {!applied && (
          <div className={styles.oldSiteWrap}>
            <button type="button" className={styles.oldSite} onClick={sulk}>
              {ui.siteAntigo} <Icon name="external" size={16} />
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
          </div>
        )}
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
        <div className={styles.row2}>
          <label className={styles.field} data-select>
            <span className={styles.srOnly}>{ui.categoria}</span>
            <select value={draft.tipo} onChange={set('tipo')}>
              <option value="">{ui.categoria}</option>
              {categorias.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.numero}</span>
            <input value={draft.numero} onChange={set('numero')} placeholder={ui.numero} />
          </label>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.ano}</span>
            <input value={draft.ano} onChange={set('ano')} placeholder={ui.ano} inputMode="numeric" />
          </label>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.ementa}</span>
            <input value={draft.ementa} onChange={set('ementa')} placeholder={ui.ementa} />
          </label>
          <label className={styles.field}>
            <span className={styles.srOnly}>{ui.texto}</span>
            <input value={draft.texto} onChange={set('texto')} placeholder={ui.texto} />
          </label>
        </div>

        <div className={styles.reveal} data-open={advanced || undefined}>
          <div className={styles.revealInner}>
            <div className={styles.row4} inert={!advanced}>
              <label className={styles.field} data-float data-select>
                <span className={styles.floatLabel}>{ui.subcategoria}</span>
                <select value={draft.subcategoria} onChange={set('subcategoria')}>
                  <option value="">{ui.todas}</option>
                  {subcategorias.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </label>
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
            </div>
          </div>
        </div>

        <div className={styles.panelFoot}>
          <button type="button" className={styles.advanced} aria-expanded={advanced} onClick={() => setAdvanced((a) => !a)}>
            {ui.avancada} <Icon name="chevron" size={16} />
          </button>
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
            <button type="submit" className={styles.submit}>
              <Icon name="search" size={16} /> {ui.buscar}
            </button>
          </div>
        </div>
      </form>

      <AnimatePresence mode="wait" initial={false}>
        {applied ? (
          <motion.div
            key="results"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: ease.enter }}
          >
            <Results
              data={data}
              list={applyFilters(atos, applied)}
              chips={chips}
              onRemoveChip={(k) => search({ ...applied, [k]: '' })}
            />
          </motion.div>
        ) : (
          <motion.div
            key="home"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.2, ease: ease.enter }}
          >
            <div className={styles.tabs} role="tablist">
              {ui.abas.map((a, i) => (
                <button key={a} type="button" role="tab" aria-selected={tab === i} className={styles.tab} onClick={() => setTab(i)}>
                  {a}
                </button>
              ))}
            </div>

            <div className={styles.tabPanel} role="tabpanel">
              {tab === 0 && (
                <ul role="list" className={styles.cards}>
                  {destaques.map((a) => (
                    <li key={a.id} className={styles.highlight}>
                      <span className={styles.cardTitle}>{a.titulo}</span>
                      <span className={styles.cardText}>{a.ementa}</span>
                    </li>
                  ))}
                </ul>
              )}
              {tab === 1 &&
                esferas.map((e) => (
                  <div key={e.nome} className={styles.sphere}>
                    <p className={styles.sphereName} data-color={e.cor}>
                      {e.nome}
                    </p>
                    <ul role="list" className={styles.catGrid}>
                      {e.itens.map(([nome, icon]) => (
                        <li key={nome + icon}>
                          <button type="button" className={styles.cat} onClick={() => search({ ...emptyFilters, tipo: nome })}>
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
                <ul role="list" className={styles.sites}>
                  {data.outrosSites.map((s) => (
                    <li key={s} className={styles.site}>
                      {s} <Icon name="external" size={14} />
                    </li>
                  ))}
                </ul>
              )}
              {tab === 3 && <p className={styles.about}>{ui.sobre}</p>}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
