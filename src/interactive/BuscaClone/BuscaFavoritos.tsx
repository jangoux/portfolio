import { useState } from 'react'
import { FavoritosGroup } from './FavoritosGroup'
import { ResultsAtual } from './ResultsAtual'
import { Scaled } from './Scaled'
import { emptyFilters, type BuscaClone } from './types'
import styles from './BuscaClone.module.css'

/**
 * Favoritos: um resultado com o marcador clicado e, por cima, o zoom do grupo "Meus Favoritos"
 * que aparece no topo dos Destaques. Clicar no marcador tira ou põe o ato na lista.
 */
export function BuscaFavoritos({ data, ids }: { data: BuscaClone; ids: string[] }) {
  const [saved, setSaved] = useState(ids)
  const atos = data.atos.filter((a) => ids.includes(a.id))
  const titles = data.atos.filter((a) => saved.includes(a.id)).map((a) => a.titulo)
  return (
    <div className={styles.favStage}>
      <div className={styles.browser}>
        <div className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <Scaled width={600}>
          <div className={styles.page} data-search-only style={{ paddingBottom: 24 }} lang="pt-BR">
            <ResultsAtual
              data={data}
              list={atos}
              filters={{ ...emptyFilters, ementa: 'ICMS' }}
              saved={saved}
              onToggleSave={(id) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))}
            />
          </div>
        </Scaled>
      </div>
      <div className={styles.favZoom} lang="pt-BR" aria-live="polite">
        <FavoritosGroup ui={data.ui} itens={titles} />
      </div>
    </div>
  )
}
