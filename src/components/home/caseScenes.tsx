import trend from '../../content/cases/busca-legislacao/dados/volta-ao-site-antigo.json'
import { complianceMock, editorMock, findMock, searchMock, testMock, trendMock } from '../../content/illustrations'
import type { CaseSummary } from '../../content/cases'
import { CaseScene, type CaseSceneProps } from '../illustration/CaseScene'
import { DeviceFrame } from '../illustration/DeviceFrame'
import { MockComplianceCard } from '../illustration/MockComplianceCard'
import { MockEditorScreen } from '../illustration/MockEditorScreen'
import { MockFindPanel } from '../illustration/MockFindPanel'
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

export const testExtra = <MockTestCard {...testMock} />

/** A cena de cada case: a tela do produto ao fundo e a peça que conta a história na frente. */
export function sceneFor(slug: CaseSummary['slug'], props: Pick<CaseSceneProps, 'active' | 'tone'>) {
  return slug === 'busca-legislacao' ? (
    <CaseScene back={searchBack} front={findFront} extra={trendExtra} {...props} />
  ) : (
    <CaseScene back={mcpBack} front={complianceFront} extra={testExtra} {...props} />
  )
}
