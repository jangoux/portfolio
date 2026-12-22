import styles from './ShotPair.module.css'

export interface ShotPairProps {
  back: { src: string; alt: string }
  front: { src: string; alt: string }
}

/** Dois prints sobrepostos sobre o bloco azul pontilhado: um atrás, outro na frente, deslocado. */
export function ShotPair({ back, front }: ShotPairProps) {
  return (
    <figure className={styles.stage} data-wide>
      <img className={styles.back} src={back.src} alt={back.alt} loading="lazy" />
      <img className={styles.front} src={front.src} alt={front.alt} loading="lazy" />
    </figure>
  )
}
