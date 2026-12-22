import { Icon } from './Icon'
import { brDate, type BuscaClone, type CloneAto } from './types'
import styles from './MiniLists.module.css'

interface MiniListProps {
  data: BuscaClone
  /** Título do card, como no produto ("Destaques", "Meus favoritos"). */
  heading: string
  /** Linha cinza sob o título. */
  note: string
  /** Ids dos atos; sem ids, usa os destaques do clone. */
  ids?: readonly string[]
  /** Marcador de cada linha: pino dos destaques ou marcador dos favoritos. */
  mark: 'destaque' | 'favorito'
  /** Rodapé do card, em destaque. */
  foot?: string
}

/**
 * Recorte de uma tela do Busca Legislação em card, no estilo das ilustrações de produto:
 * cabeçalho com ícone, lista curta de atos e um rodapé. Só desenho, sem interação.
 */
export function MiniList({ data, heading, note, ids, mark, foot }: MiniListProps) {
  const list = (ids ?? data.destaques)
    .map((id) => data.atos.find((a) => a.id === id))
    .filter((a): a is CloneAto => !!a)
    .slice(0, 4)

  return (
    <div className={styles.card} data-mark={mark} lang="pt-BR" aria-hidden="true">
      <div className={styles.head}>
        <span className={styles.badge}>
          <Icon name={mark === 'favorito' ? 'bookmark' : 'folder'} size={16} filled={mark === 'favorito'} />
        </span>
        <span>
          <b className={styles.heading}>{heading}</b>
          <span className={styles.note}>{note}</span>
        </span>
      </div>
      <ul role="list" className={styles.rows}>
        {list.map((a) => (
          <li key={a.id} className={styles.row}>
            <Icon name="bookmark" size={14} filled={mark === 'favorito'} />
            <span className={styles.rowTitle}>{a.titulo}</span>
            <span className={styles.rowDate}>{brDate(a.data)}</span>
          </li>
        ))}
      </ul>
      {foot && <p className={styles.foot}>{foot}</p>}
    </div>
  )
}
