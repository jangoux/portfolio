import styles from './TestIdPaths.module.css'

export interface TestIdPath {
  title: string
  text: string
}

export interface TestIdPathsProps {
  title: string
  /** Quem ajuda a escrever o id (entram no caminho principal). */
  helpers: readonly (TestIdPath & { icon: 'builder' | 'mcp' })[]
  main: TestIdPath & { code: string }
  fallback: TestIdPath
  /** Atributo gerado, ex.: data-testid. */
  result: string
  /** O que o QA ganha no fim do fluxo. */
  outcome: { title: string; items: readonly string[] }
}

const ICONS = {
  builder: 'M4 5h16v4H4zM4 13h7v6H4zM14 13h6v6h-6z',
  mcp: 'M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 12l8-4.5M12 12v9M12 12L4 7.5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  check: 'M5 12l4 4 10-10',
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className={styles.icon} aria-hidden="true">
      <path d={d} />
    </svg>
  )
}

/**
 * Fluxo dos IDs de teste: builder e MCP ajudam a escrever o id no template (a regra),
 * que vira o atributo no HTML e alimenta os testes automatizados. O automático é a rede de segurança.
 */
export function TestIdPaths({ title, helpers, main, fallback, result, outcome }: TestIdPathsProps) {
  return (
    <figure className={styles.root} data-wide>
      <figcaption className={styles.title}>{title}</figcaption>
      <div className={styles.flow}>
        <ul className={styles.helpers}>
          {helpers.map((h) => (
            <li key={h.title} className={styles.helper}>
              <Icon d={ICONS[h.icon]} />
              <span>
                <strong>{h.title}</strong>
                <span>{h.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <span className={styles.link} data-n="1" aria-hidden="true" />

        <div className={styles.main}>
          <span className={styles.badge}>A regra</span>
          <strong>{main.title}</strong>
          <code className={styles.code}>{main.code}</code>
          <span className={styles.muted}>{main.text}</span>
        </div>

        <span className={styles.link} data-n="2" aria-hidden="true">
          <code className={styles.attr}>{result}</code>
        </span>

        <div className={styles.outcome}>
          <strong>{outcome.title}</strong>
          <ul>
            {outcome.items.map((it) => (
              <li key={it}>
                <Icon d={ICONS.check} />
                {it}
              </li>
            ))}
          </ul>
        </div>

        <div className={styles.fallback}>
          <Icon d={ICONS.shield} />
          <span>
            <strong>{fallback.title}</strong>
            <span>{fallback.text}</span>
          </span>
        </div>
      </div>
    </figure>
  )
}
