import { HomeTabs } from './HomeTabs'
import { Scaled } from './Scaled'
import type { BuscaClone } from './types'
import styles from './BuscaClone.module.css'

/** A aba Destaques como está no ar, numa janela de navegador encolhida para caber ao lado de outra. */
export function BuscaDestaques({ data }: { data: BuscaClone }) {
  return (
    <div className={styles.browser}>
      <div className={styles.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Scaled width={780}>
        <div className={styles.page} data-search-only style={{ paddingBottom: 28 }} lang="pt-BR">
          <HomeTabs data={data} />
        </div>
      </Scaled>
    </div>
  )
}
