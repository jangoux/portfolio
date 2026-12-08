import styles from './MockEditorScreen.module.css'

export interface MockEditorScreenProps {
  tool: string
  /** Linhas de código: cada linha é uma lista de trechos, alternando texto e destaque. */
  code: readonly (readonly string[])[]
  check: string
}

/** Editor com a IA chamando a ferramenta do design system e o código saindo conforme. */
export function MockEditorScreen({ tool, code, check }: MockEditorScreenProps) {
  return (
    <div className={styles.screen}>
      <span className={styles.tool}>
        <span className={styles.toolDot} />
        {tool}
      </span>
      <pre className={styles.code}>
        {code.map((line, i) => (
          <span key={i} className={styles.line}>
            <span className={styles.gutter}>{i + 1}</span>
            {line.map((part, j) => (
              <span key={j} data-token={j % 2 ? 'value' : 'plain'}>
                {part}
              </span>
            ))}
          </span>
        ))}
      </pre>
      <span className={styles.check}>{check}</span>
    </div>
  )
}
