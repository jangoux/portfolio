import { useMemo, useState } from 'react'
import { Icon } from './Icon'
import { Results } from './Results'
import { applyFilters, emptyFilters, type BuscaClone, type Filters } from './types'
import styles from './BuscaClone.module.css'

export interface BuscaModeloProps {
  data: BuscaClone
}

const START: Filters = { ...emptyFilters, ementa: 'divulga os dias de feriados na' }

/** Modelo 3: página de resultados com "Tipo de ato", situação, período e os cards novos. */
export function BuscaModelo3({ data }: BuscaModeloProps) {
  const { ui, atos } = data
  const tipos = useMemo(() => [...new Set(atos.map((a) => a.tipo))], [atos])
  const [draft, setDraft] = useState<Filters>(START)
  const [applied, setApplied] = useState<Filters>(START)
  const set = (k: keyof Filters) => (e: { target: { value: string } }) => setDraft((d) => ({ ...d, [k]: e.target.value }))
  const list = applyFilters(atos, applied)

  const labels: Partial<Record<keyof Filters, string>> = {
    tipo: ui.tipoAto,
    numero: ui.numeroAto,
    ano: ui.ano,
    ementa: ui.ementa,
    texto: ui.texto,
    situacao: ui.situacao,
  }
  const chips = (Object.keys(labels) as (keyof Filters)[])
    .filter((k) => applied[k] && applied[k] !== 'Todas')
    .map((k) => ({ key: k, label: labels[k] ?? k, value: applied[k].length > 18 ? `${applied[k].slice(0, 18)}…` : applied[k] }))
  const remove = (k: string) => {
    const next = { ...applied, [k]: '' }
    setApplied(next)
    setDraft(next)
  }

  return (
    <div className={styles.page} lang="pt-BR">
      <p className={styles.crumbs}>
        <span className={styles.crumbLink}>{ui.inicio}</span> / <b>{ui.resultadosMigalha}</b>
      </p>
      <div className={styles.titleRow}>
        <span className={styles.backLink}>
          <Icon name="back" size={16} /> {ui.voltar}
        </span>
        <h4 className={styles.title}>{ui.titulo}</h4>
      </div>

      <form
        className={styles.panel}
        onSubmit={(e) => {
          e.preventDefault()
          setApplied(draft)
        }}
      >
        <p className={styles.tip}>
          <Icon name="info" size={14} /> {ui.dica}
        </p>
        <div className={styles.row3}>
          <div className={styles.group}>
            <label className={styles.field} data-select>
              <span className={styles.srOnly}>{ui.tipoAto}</span>
              <select value={draft.tipo} onChange={set('tipo')}>
                <option value="">{ui.tipoAto}</option>
                {tipos.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className={styles.field}>
              <span className={styles.srOnly}>{ui.numeroAto}</span>
              <input value={draft.numero} onChange={set('numero')} placeholder={ui.numeroAto} />
            </label>
            <label className={styles.field} data-float>
              <span className={styles.floatLabel}>{ui.ano}</span>
              <input value={draft.ano} onChange={set('ano')} placeholder={ui.anoEx} inputMode="numeric" />
            </label>
          </div>
          <label className={styles.field} data-float>
            <span className={styles.floatLabel}>{ui.ementa}</span>
            <input value={draft.ementa} onChange={set('ementa')} />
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
            <span className={styles.srOnly}>{ui.periodoInicio}</span>
            <input type="date" value={draft.inicio} onChange={set('inicio')} aria-label={ui.periodoInicio} />
          </label>
          <label className={styles.field} data-date>
            <span className={styles.srOnly}>{ui.periodoFim}</span>
            <input type="date" value={draft.fim} onChange={set('fim')} aria-label={ui.periodoFim} />
          </label>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.clear}
              onClick={() => {
                setDraft(emptyFilters)
                setApplied(emptyFilters)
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

      <Results data={data} list={list} chips={chips} onRemoveChip={remove} />
    </div>
  )
}
