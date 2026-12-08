import { complianceMock, editorMock, findMock, searchMock } from '../../content/illustrations'
import type { CaseSummary } from '../../content/cases'
import { CaseScene, type CaseSceneProps } from '../illustration/CaseScene'
import { DeviceFrame } from '../illustration/DeviceFrame'
import { MockComplianceCard } from '../illustration/MockComplianceCard'
import { MockEditorScreen } from '../illustration/MockEditorScreen'
import { MockFindPanel } from '../illustration/MockFindPanel'
import { MockSearchScreen } from '../illustration/MockSearchScreen'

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

/** A cena de cada case: a tela do produto ao fundo e a peça que conta a história na frente. */
export function sceneFor(slug: CaseSummary['slug'], props: Pick<CaseSceneProps, 'active' | 'tone'>) {
  return slug === 'busca-legislacao' ? (
    <CaseScene back={searchBack} front={findFront} {...props} />
  ) : (
    <CaseScene back={mcpBack} front={complianceFront} {...props} />
  )
}
