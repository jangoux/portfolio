import { Icon } from './Icon'
import { type BuscaClone, type CloneAto } from './types'
import styles from './AtoView.module.css'

/** O ato aberto, como no site: migalhas, título com etiquetas, "Salvar em PDF", aviso do DOU e o visualizador do PDF. */
export function AtoView({
  data,
  ato,
  saved,
  onBack,
  onHome,
  onToggleSave,
}: {
  data: BuscaClone
  ato: CloneAto
  saved: boolean
  onBack: () => void
  /** "Início" nas migalhas: volta para a home. */
  onHome: () => void
  onToggleSave: () => void
}) {
  const { ui } = data
  return (
    <div className={styles.ato}>
      <p className={styles.crumbs}>
        <button type="button" data-home className={styles.home} onClick={onHome}>
          {ui.inicio}
        </button>
        <span>/</span>
        {[ato.esfera, ato.tipo, ato.subcategoria].filter(Boolean).map((c) => (
          <span key={c}>{c} /</span>
        ))}
        <b>{ato.titulo}</b>
      </p>
      <div className={styles.head}>
        <button type="button" className={styles.back} aria-label={ui.voltar} onClick={onBack}>
          <Icon name="back" size={16} />
        </button>
        <div className={styles.heading}>
          <p className={styles.title}>{ato.titulo}</p>
          <p className={styles.tags}>
            <span className={styles.date}>
              <Icon name="calendar" size={11} /> {ato.data.split('-').reverse().join('/')}
            </span>
            <span className={styles.original}>{ui.textoOriginal}</span>
            <button
              type="button"
              data-ato-save
              className={styles.mark}
              data-on={saved || undefined}
              aria-pressed={saved}
              aria-label={`${ui.salvar}: ${ato.titulo}`}
              onClick={onToggleSave}
            >
              <Icon name="bookmark" size={16} filled={saved} />
            </button>
          </p>
        </div>
        <span className={styles.info}>
          <Icon name="info" size={14} />
        </span>
        <span className={styles.save}>{ui.salvarPdf}</span>
      </div>
      <p className={styles.notice}>{ui.avisoDou}</p>
      <div className={styles.viewer} aria-hidden="true">
        <div className={styles.toolbar}>
          <span>☰</span>
          <span className={styles.file}>{ato.numero.replace(/\D/g, '')}-{ato.data}.pdf</span>
          <span className={styles.pages}>1 / 1</span>
          <span>−</span>
          <span className={styles.zoom}>100%</span>
          <span>+</span>
        </div>
        <div className={styles.doc}>
          <div className={styles.thumb}>
            <span />
          </div>
          <div className={styles.paper}>
            <p className={styles.docTitle}>{ato.titulo}</p>
            <p className={styles.docEmenta}>{ato.ementa}</p>
            <p className={styles.docBody}>
              <b>{ui.atoCorpoAbertura}</b> {ui.atoCorpo}
            </p>
            <p className={styles.docBody}>
              <b>Art. 1º</b> {ui.atoArt1}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
