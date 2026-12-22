import styles from './ScreenGrid.module.css'

export interface GridScreen {
  src: string
  alt: string
  /** Tipo do padrão, ex.: Consulta. */
  type: string
  /** Linha de apoio, ex.: encontrado em 25 de 65 aplicações. */
  note: string
  /** Ponto da imagem que fica visível no recorte 4:3, ex.: 'top center'. Padrão: topo à esquerda. */
  position?: string
}

/** Telas em grade 2×2, divididas por linhas, cada uma com o tipo e a frequência embaixo. */
export function ScreenGrid({ screens }: { screens: readonly GridScreen[] }) {
  return (
    <figure className={styles.root} data-wide>
      <ul role="list" className={styles.grid}>
      {screens.map((s) => (
        <li key={s.src} className={styles.item}>
          <div className={styles.frame}>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" style={s.position ? { objectPosition: s.position } : undefined} />
          </div>
          <p className={styles.caption}>
            <strong>{s.type}</strong> {s.note}
          </p>
        </li>
      ))}
    </ul>
    </figure>
  )
}
