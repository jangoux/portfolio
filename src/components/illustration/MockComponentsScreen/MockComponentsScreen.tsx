import styles from './MockComponentsScreen.module.css'

export interface MockComponentsScreenProps {
  title: string
  nav: readonly string[]
  activeNav: number
  heading: string
  variants: readonly string[]
}

/** Catálogo do Antichaos: menu de componentes e a página do Button com variantes e tokens. */
export function MockComponentsScreen({ title, nav, activeNav, heading, variants }: MockComponentsScreenProps) {
  return (
    <div className={styles.screen}>
      <aside className={styles.sidebar}>
        <span className={styles.brand}>{title}</span>
        {nav.map((item, i) => (
          <span key={item} className={styles.navItem} data-active={i === activeNav || undefined}>
            {item}
          </span>
        ))}
      </aside>
      <div className={styles.canvas}>
        <span className={styles.heading}>{heading}</span>
        <div className={styles.buttons}>
          {variants.map((v) => (
            <span key={v} className={styles.button} data-variant={v.toLowerCase()}>
              {v}
            </span>
          ))}
        </div>
        <div className={styles.row}>
          <span className={styles.input} />
          <span className={styles.toggle} />
          <span className={styles.checkbox} />
        </div>
        <div className={styles.tokens}>
          <span data-token="ink" />
          <span data-token="surface" />
          <span data-token="accent" />
          <span data-token="slate" />
        </div>
      </div>
    </div>
  )
}
