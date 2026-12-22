import { HomeTabs } from './HomeTabs'
import { BuscaFrame } from './BuscaFrame'
import type { BuscaClone } from './types'
import styles from './BuscaClone.module.css'

/** Só as abas da home (Destaques aberta), na moldura do navegador, como no site. */
export function BuscaDestaques({ data, hint }: { data: BuscaClone; hint?: string }) {
  return (
    <BuscaFrame hint={hint}>
      <div className={styles.page} data-search-only style={{ paddingBottom: 24 }} lang="pt-BR">
        <HomeTabs data={data} />
      </div>
    </BuscaFrame>
  )
}
