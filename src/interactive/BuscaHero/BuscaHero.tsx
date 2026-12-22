import { BuscaModelo3, type BuscaClone } from '../BuscaClone'
import type { Filters } from '../BuscaClone/types'
import { DemoStage, HERO_LOOP, ROTEIROS } from '../SearchRoadmap'
import type { DemoStep } from '../SearchRoadmap/useSearchDemo'
import { BrowserWindow } from './BrowserWindow'
import styles from './BuscaHero.module.css'

/**
 * Topo do case: a home atual do Busca Legislação numa janela de navegador,
 * sendo usada sozinha (a mesma demonstração da timeline). O visitante pode assumir.
 */
export function BuscaHero({
  data,
  title,
  steps = ROTEIROS.hero,
  initialFilters,
  findOpen,
  framed = false,
  replay = true,
}: {
  data: BuscaClone
  title: string
  /** Roteiro da demonstração; por padrão, o do topo (menu de tipo de ato). */
  steps?: readonly DemoStep[]
  initialFilters?: Filters
  findOpen?: boolean
  /** No meio do texto: a janela vai sobre o quadro azul de papel do case, na largura larga. */
  framed?: boolean
  /** Mostra o botão de ver de novo no fim (no quadro). Desligado, a demo para no estado final. */
  replay?: boolean
}) {
  const window = (
    <BrowserWindow title={title}>
      <DemoStage steps={steps} loop={framed ? undefined : HERO_LOOP} runKey={title} showEnd={framed && replay}>
        {() => <BuscaModelo3 data={data} initialFilters={initialFilters} findOpen={findOpen} />}
      </DemoStage>
    </BrowserWindow>
  )
  return framed ? (
    <div className={styles.frame} data-wide>
      {window}
    </div>
  ) : (
    window
  )
}
