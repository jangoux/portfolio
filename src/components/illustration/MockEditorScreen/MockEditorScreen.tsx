import styles from './MockEditorScreen.module.css'

export interface McpCall {
  tool: string
  arg: string
}

export interface MockEditorScreenProps {
  /** Linhas de código: cada linha é uma lista de trechos, alternando texto e destaque. */
  code: readonly (readonly string[])[]
  chatTitle: string
  prompt: string
  /** Chamadas da IA às ferramentas do servidor MCP. */
  calls: readonly McpCall[]
}

/** Editor com o painel da IA: o pedido, as chamadas ao MCP do design system e o código gerado. */
export function MockEditorScreen({ code, chatTitle, prompt, calls }: MockEditorScreenProps) {
  return (
    <div className={styles.screen}>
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
      <div className={styles.chat}>
        <span className={styles.chatTitle}>{chatTitle}</span>
        <span className={styles.prompt}>{prompt}</span>
        <ul className={styles.calls}>
          {calls.map((c) => (
            <li key={c.tool} className={styles.call}>
              <span className={styles.done} />
              <span className={styles.tool}>{c.tool}</span>
              <span className={styles.arg}>{c.arg}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
