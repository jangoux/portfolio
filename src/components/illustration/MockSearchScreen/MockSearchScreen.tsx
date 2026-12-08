import styles from './MockSearchScreen.module.css'

export interface MockSearchScreenProps {
  title: string
  subtitle: string
  fields: readonly string[]
  submit: string
  tabs: readonly string[]
  activeTab: number
  categories: readonly string[]
}

/** Home do Busca Legislação: formulário de busca, abas e grade de categorias. */
export function MockSearchScreen({ title, subtitle, fields, submit, tabs, activeTab, categories }: MockSearchScreenProps) {
  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <span className={styles.title}>{title}</span>
        <span className={styles.subtitle}>{subtitle}</span>
      </div>
      <div className={styles.form}>
        <div className={styles.fields}>
          {fields.map((f) => (
            <span key={f} className={styles.field}>
              {f}
            </span>
          ))}
        </div>
        <span className={styles.submit}>{submit}</span>
      </div>
      <div className={styles.tabs}>
        {tabs.map((tab, i) => (
          <span key={tab} className={styles.tab} data-active={i === activeTab || undefined}>
            {tab}
          </span>
        ))}
      </div>
      <div className={styles.grid}>
        {categories.map((c) => (
          <span key={c} className={styles.category}>
            <span className={styles.icon} />
            {c}
          </span>
        ))}
      </div>
    </div>
  )
}
