import { BuscaModelo3, type BuscaClone } from '../BuscaClone'
import { DemoStage, ROTEIROS } from '../SearchRoadmap'
import styles from './BuscaHero.module.css'

/**
 * Topo do case: a home atual do Busca Legislação numa janela de navegador,
 * sendo usada sozinha (a mesma demonstração da timeline). O visitante pode assumir.
 */
export function BuscaHero({ data, title }: { data: BuscaClone; title: string }) {
  return (
    <div className={styles.browser}>
      <div className={styles.chrome} aria-hidden="true">
        <span />
        <span />
        <span />
        <b>{title}</b>
      </div>
      <div className={styles.viewport}>
        <DemoStage steps={ROTEIROS['3']} runKey="hero">
          {() => <BuscaModelo3 data={data} />}
        </DemoStage>
      </div>
    </div>
  )
}
