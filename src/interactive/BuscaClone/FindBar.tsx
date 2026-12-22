import { Icon } from './Icon'
import styles from './ResultsAtual.module.css'

export interface FindFields {
  epigrafe: boolean
  ementa: boolean
}

interface FindBarProps {
  ui: Record<string, string>
  term: string
  onTerm: (t: string) => void
  fields: FindFields
  onFields: (f: FindFields) => void
  page: number
  pages: number
  count: number
  index: number
  onPrev: () => void
  onNext: () => void
  onClose: () => void
}

/** O Ctrl+F do site: caixa no canto de cima, com setas, página da ocorrência e onde buscar. */
export function FindBar({ ui, term, onTerm, fields, onFields, page, pages, count, index, onPrev, onNext, onClose }: FindBarProps) {
  return (
    <div className={styles.find} role="search">
      <div className={styles.findRow}>
        <label className={styles.findInput}>
          <span className={styles.srOnly}>{ui.localizar}</span>
          <input
            data-find
            value={term}
            placeholder={ui.localizar}
            onChange={(e) => onTerm(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') (e.shiftKey ? onPrev : onNext)()
              if (e.key === 'Escape') onClose()
            }}
          />
          {term && (
            <span className={styles.findCount} aria-live="polite">
              {index}/{count}
            </span>
          )}
        </label>
        <button type="button" className={styles.findBtn} aria-label={ui.anterioresOcorrencia} disabled={!count} onClick={onPrev}>
          <Icon name="chevron" size={20} />
        </button>
        <button type="button" className={styles.findBtn} data-find-next aria-label={ui.proximaOcorrencia} disabled={!count} onClick={onNext}>
          <Icon name="chevron" size={20} />
        </button>
        <button type="button" className={styles.findBtn} aria-label={ui.fechar} onClick={onClose}>
          <Icon name="close" size={18} />
        </button>
      </div>
      <p className={styles.findPage}>
        {ui.pagina} {page} {ui.de} {pages}
      </p>
      <div className={styles.findWhere}>
        <span>{ui.buscarEm}</span>
        <label>
          <input type="checkbox" checked={fields.epigrafe} onChange={(e) => onFields({ ...fields, epigrafe: e.target.checked })} />
          {ui.epigrafe}
        </label>
        <label>
          <input type="checkbox" checked={fields.ementa} onChange={(e) => onFields({ ...fields, ementa: e.target.checked })} />
          {ui.ementa}
        </label>
      </div>
    </div>
  )
}
