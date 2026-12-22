import { PainGrid } from './PainGrid'
import { ScreenGrid } from './ScreenGrid'
import { TimeCompare } from './TimeCompare'
import { ShotPair } from './ShotPair'
import { TestIdPaths } from './TestIdPaths'
import { MediaSplit } from './MediaSplit'
import { PatternBars } from './PatternBars'
import { SkillsFlow } from './SkillsFlow'
import { KnowledgeExplorer } from '../../interactive/KnowledgeExplorer'
import type { MDXComponents } from 'mdx/types'
import { FeaturePair } from './FeaturePair'
import { ModalLink } from './ModalLink'
import { CardGrid } from './CardGrid'
import { Children, isValidElement, type ReactNode } from 'react'
import { AgentReadinessMeter } from '../../interactive/AgentReadinessMeter'
import { ScreenStack } from './ScreenStack'
import { StickyQuotes } from './StickyQuotes'
import { BigNumbers } from './BigNumbers'
import { BuscaClone2, BuscaClone3 } from '../../interactive/BuscaClone'
import { SearchRoadmap } from '../../interactive/SearchRoadmap'
import { BarChart } from './BarChart'
import { Callout } from './Callout'
import { DecisionNote } from './DecisionNote'
import { sectionId } from './CaseTimeline'
import { DiscoveryStep, DiscoverySteps } from './DiscoverySteps'
import { Figure } from './Figure'
import { LineChart } from './LineChart'
import { Quote } from './Quote'
import { Stat } from './Stat'

/** Texto puro de um título do MDX, para gerar a âncora. */
function textOf(node: ReactNode): string {
  return Children.toArray(node)
    .map((c) =>
      typeof c === 'string' || typeof c === 'number'
        ? String(c)
        : isValidElement<{ children?: ReactNode }>(c)
          ? textOf(c.props.children)
          : '',
    )
    .join('')
}

/** Componentes disponíveis dentro dos MDX dos cases, sem precisar importar. */
export const mdxComponents: MDXComponents = {
  MediaSplit,
  PainGrid,
  ScreenGrid,
  TimeCompare,
  ShotPair,
  TestIdPaths,
  PatternBars,
  SkillsFlow,
  KnowledgeExplorer,
  Figure,
  AgentReadinessMeter,
  Quote,
  Callout,
  DecisionNote,
  FeaturePair,
  ModalLink,
  CardGrid,
  Stat,
  ScreenStack,
  StickyQuotes,
  BigNumbers,
  BuscaClone2,
  SearchRoadmap,
  BuscaClone3,
  DiscoverySteps,
  DiscoveryStep,
  BarChart,
  LineChart,
  h2: ({ children }) => <h2 id={sectionId(textOf(children))}>{children}</h2>,
  h3: ({ children }) => <h3 id={sectionId(textOf(children))}>{children}</h3>,
  img: ({ src = '', alt = '' }) => <Figure src={src} alt={alt} />,
  a: ({ href = '', children }) => {
    const external = /^https?:/.test(href)
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    )
  },
}
