import { designSystemMock, editorMock, findMock, searchMock } from '../../content/illustrations'
import type { CaseSummary } from '../../content/cases'
import { CaseScene, type CaseSceneProps } from '../illustration/CaseScene'
import { DeviceFrame } from '../illustration/DeviceFrame'
import { MockComponentsScreen } from '../illustration/MockComponentsScreen'
import { MockEditorScreen } from '../illustration/MockEditorScreen'
import { MockFindPanel } from '../illustration/MockFindPanel'
import { MockSearchScreen } from '../illustration/MockSearchScreen'

export const searchBack = (
  <DeviceFrame bar={searchMock.title}>
    <MockSearchScreen {...searchMock} />
  </DeviceFrame>
)

export const findFront = <MockFindPanel {...findMock} />

export const catalogBack = (
  <DeviceFrame bar={`${designSystemMock.title} · ${designSystemMock.heading}`}>
    <MockComponentsScreen {...designSystemMock} />
  </DeviceFrame>
)

export const editorFront = (
  <DeviceFrame tone="dark" bar={editorMock.file}>
    <MockEditorScreen tool={editorMock.tool} code={editorMock.code} check={editorMock.check} />
  </DeviceFrame>
)

/** A cena de cada case: a tela do produto ao fundo e a peça que conta a história na frente. */
export function sceneFor(slug: CaseSummary['slug'], props: Pick<CaseSceneProps, 'active' | 'tone'>) {
  return slug === 'busca-legislacao' ? (
    <CaseScene back={searchBack} front={findFront} {...props} />
  ) : (
    <CaseScene back={catalogBack} front={editorFront} {...props} />
  )
}
