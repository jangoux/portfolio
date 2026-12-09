import { Photo, type PhotoProps } from '../../ui/Photo'
import styles from './AboutSide.module.css'

export interface AboutSideProps {
  title: string
  paragraphs: readonly string[]
  photo: Pick<PhotoProps, 'src' | 'alt' | 'placeholder'>
  /** Altura da foto; varia entre os lados para o ritmo não ficar duro. */
  photoHeight?: string
}

/** Um lado do "sobre": texto à esquerda, foto arredondada à direita (embaixo no celular). */
export function AboutSide({ title, paragraphs, photo, photoHeight = '380px' }: AboutSideProps) {
  return (
    <div className={styles.side}>
      <div className={styles.text}>
        <h3 className={styles.title}>{title}</h3>
        {paragraphs.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className={styles.photo}>
        <Photo {...photo} height={photoHeight} />
      </div>
    </div>
  )
}
