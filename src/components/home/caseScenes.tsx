import storybookCover from '../../content/cases/antichaos/imagens/01-storybook-capa.jpg'
import styles from './caseScenes.module.css'
import trend from '../../content/cases/busca-legislacao/dados/volta-ao-site-antigo.json'
import {
  complianceMock,
  editorMock,
  findMock,
  heatmapMock,
  notesMock,
  searchMock,
  sitemapMock,
  testMock,
  trendMock,
} from '../../content/illustrations'
import type { CaseSummary } from '../../content/cases'
import { CaseScene, type CaseSceneProps } from '../illustration/CaseScene'
import { DeviceFrame } from '../illustration/DeviceFrame'
import { MockComplianceCard } from '../illustration/MockComplianceCard'
import { MockEditorScreen } from '../illustration/MockEditorScreen'
import { MockFindPanel } from '../illustration/MockFindPanel'
import { MockHeatmap } from '../illustration/MockHeatmap'
import { MockSitemap } from '../illustration/MockSitemap'
import { MockStickyNotes } from '../illustration/MockStickyNotes'
import type { CollagePiece } from '../illustration/ProductCollage'
import { MockSearchScreen } from '../illustration/MockSearchScreen'
import { MockTestCard } from '../illustration/MockTestCard'
import { MockTrendCard } from '../illustration/MockTrendCard'

export const searchBack = (
  <DeviceFrame bar={searchMock.title}>
    <MockSearchScreen {...searchMock} />
  </DeviceFrame>
)

export const findFront = <MockFindPanel {...findMock} />

/** O MCP em ação: o editor com a IA consultando o design system. */
export const mcpBack = (
  <DeviceFrame tone="dark" bar={editorMock.file}>
    <MockEditorScreen code={editorMock.code} chatTitle={editorMock.chatTitle} prompt={editorMock.prompt} calls={editorMock.calls} />
  </DeviceFrame>
)

export const complianceFront = <MockComplianceCard {...complianceMock} />

const staff = trend.series.find((serie) => serie.destaque) ?? trend.series[0]

/** Resultado do case 1, com os dados do relatório de uso. */
export const trendExtra = (
  <MockTrendCard
    title={trendMock.title}
    delta={trendMock.delta}
    values={staff.pontos.map((p) => p.valor)}
    labels={staff.pontos.map((p) => p.mes)}
  />
)

/** A capa do Storybook do Antichaos: mostra que existe um design system de verdade. */
export const storybookBack = (
  <DeviceFrame bar="Antichaos · Storybook">
    <img src={storybookCover} alt="" className={styles.shot} />
  </DeviceFrame>
)

export const testExtra = <MockTestCard {...testMock} />

/** A cena de cada case: a tela do produto ao fundo e a peça que conta a história na frente. */
export function sceneFor(slug: CaseSummary['slug'], props: Pick<CaseSceneProps, 'active' | 'tone'>) {
  return slug === 'busca-legislacao' ? (
    <CaseScene back={searchBack} front={findFront} extra={trendExtra} {...props} />
  ) : (
    <CaseScene back={storybookBack} layout="still" tone="inverse" {...props} />
  )
}

/**
 * Fundo do hero: o trabalho de produto inteiro, da pesquisa ao código.
 * Discovery → arquitetura → interface → análise de uso → design system → IA → QA.
 */
export const heroPieces: readonly CollagePiece[] = [
  { id: 'sitemap', node: <MockSitemap {...sitemapMock} />, x: 22, y: 64, width: 17, rotate: -3, depth: 0.3 },
  { id: 'notes', node: <MockStickyNotes {...notesMock} />, x: 40, y: 8, width: 12, rotate: -4, depth: 0.6 },
  { id: 'search', node: searchBack, x: 52, y: 14, width: 30, rotate: -1.5, depth: 0.25 },
  { id: 'trend', node: trendExtra, x: 80, y: 4, width: 16, rotate: 3, depth: 0.8 },
  { id: 'heatmap', node: <MockHeatmap {...heatmapMock} />, x: 40, y: 50, width: 14, rotate: 2, depth: 0.5 },
  { id: 'find', node: findFront, x: 72, y: 44, width: 19, rotate: -3, depth: 1 },
  { id: 'mcp', node: mcpBack, x: 55, y: 66, width: 27, rotate: 1.5, depth: 0.45 },
  { id: 'compliance', node: complianceFront, x: 85, y: 70, width: 12, rotate: 4, depth: 0.9 },
  { id: 'test', node: testExtra, x: 87, y: 32, width: 12, rotate: -5, depth: 0.7 },
]

/** Hero: um recorte só, juntando os dois cases (o MCP, a busca e o resultado de uso). */
export function heroScene(active: boolean) {
  return <CaseScene back={mcpBack} front={findFront} extra={trendExtra} tone="accent" active={active} />
}
