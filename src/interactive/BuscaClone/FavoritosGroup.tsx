import { Icon } from './Icon'
import styles from './BuscaClone.module.css'

/** "Meus Favoritos": o primeiro grupo dos Destaques, com os atos que a pessoa marcou. */
export function FavoritosGroup({ ui, itens }: { ui: Record<string, string>; itens: string[] }) {
  return (
    <>
      <p className={styles.hlTitle} data-fav>
        <span className={styles.favIcon}>
          <Icon name="bookmark" size={14} filled />
        </span>
        {ui.meusFavoritos} <span>({itens.length})</span>
        <span className={styles.favInfo} title={ui.favoritosInfo} aria-label={ui.favoritosInfo}>
          <Icon name="info" size={13} />
        </span>
      </p>
      <ul role="list" className={styles.favList}>
        {itens.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  )
}
