import { Icon } from './Icon'
import styles from './BuscaClone.module.css'

/** Botão Buscar: com `loading`, fica cinza, desabilitado e com um spinner no lugar da lupa. */
export function SearchButton({ label, loading }: { label: string; loading: boolean }) {
  return (
    <button type="submit" className={styles.submit} disabled={loading} aria-busy={loading || undefined}>
      {loading ? <span className={styles.spinner} aria-hidden="true" /> : <Icon name="search" size={16} />} {label}
    </button>
  )
}

/** Esqueleto da lista de resultados, enquanto a busca "carrega". */
export function ResultsSkeleton() {
  return (
    <div className={styles.results} aria-hidden="true">
      <span className={styles.skelLine} style={{ width: '45%' }} />
      <ul role="list" className={styles.cards}>
        {[0, 1, 2].map((i) => (
          <li key={i} className={styles.card}>
            <span className={styles.skelLine} style={{ width: '70%', height: 14 }} />
            <span className={styles.skelLine} style={{ width: '35%' }} />
            <span className={styles.skelBlock} />
          </li>
        ))}
      </ul>
    </div>
  )
}
