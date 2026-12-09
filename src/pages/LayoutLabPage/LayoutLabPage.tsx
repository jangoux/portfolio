/* Página de teste (não linkada): três propostas de layout para o corpo do case.
   Texto fixo de propósito: é um laboratório, some quando a proposta for escolhida. */
import { useSearchParams } from 'react-router-dom'
import { BarChart, type BarChartData } from '../../components/case/BarChart'
import { Callout } from '../../components/case/Callout'
import { CaseHero } from '../../components/case/CaseHero'
import { CaseTimeline, sectionId, type TimelineMilestone } from '../../components/case/CaseTimeline'
import { LineChart, type LineChartData } from '../../components/case/LineChart'
import timeline from '../../content/cases/busca-legislacao/dados/timeline.json'
import origem from '../../content/cases/busca-legislacao/dados/origem-acessos-atos.json'
import volta from '../../content/cases/busca-legislacao/dados/volta-ao-site-antigo.json'
import { Label } from '../../components/ui/Label'
import { PageLayout } from '../../components/layout/PageLayout'
import imgGrafico from '../../content/cases/busca-legislacao/imagens/grafico-02-origem-acessos-atos.png'
import imgHome from '../../content/cases/busca-legislacao/imagens/03-modelo2-home-formulario-pge.png'
import imgPopover from '../../content/cases/busca-legislacao/imagens/04-proposta-popover-subcategorias.png'
import imgCards from '../../content/cases/busca-legislacao/imagens/05-modelo3-resultados-novos-cards.png'
import s from './LayoutLabPage.module.css'

type Variant = 'a' | 'b' | 'c' | 'd'
const VARIANTS: { id: Variant; name: string; ref: string }[] = [
  {
    id: 'd',
    name: 'D · A refinada',
    ref: 'métricas abaixo do título, timeline flutuante, destaques na margem, gráficos animados',
  },
  {
    id: 'a',
    name: 'A · Grid editorial',
    ref: 'títulos e números na margem (estilo Jason Yuan)',
  },
  {
    id: 'b',
    name: 'B · Faixas',
    ref: 'coluna estreita + faixas de borda a borda (estilo Kyson Dana)',
  },
  {
    id: 'c',
    name: 'C · Largura total',
    ref: 'tudo alinhado à esquerda, texto ao lado da mídia (estilo Tom Parkes)',
  },
]

const T = {
  h: 'Encurtar o caminho até o ato',
  intro:
    'Se a busca ainda não levava as pessoas até os atos, a saída foi encurtar o caminho. Por volta de maio de 2026, lançamos duas funcionalidades com esse objetivo.',
  destaques1:
    'Reúnem na home os atos que a SEFA/PA precisa divulgar e os de amplo interesse público. Quem procura um desses atos não precisa buscar.',
  destaques2:
    'O impacto na encontrabilidade foi direto: os destaques já levam quase tantos acessos aos atos quanto a própria busca. Entre os usuários externos, são a principal porta de entrada (34%).',
  fonte: 'Fonte: relatório PostHog de out–dez de 2026.',
  nota: 'Link direto reúne favoritos do navegador, atalhos e links colados. Outros caminhos somam categorias, Teams, portal da SEFA e outros sites.',
  favoritos:
    'Os destaques atendem ao interesse geral, mas cada usuário tem os atos que consulta no dia a dia. Com os favoritos, cada pessoa monta os próprios destaques, com autonomia para decidir o que fica a um clique.',
  decisaoT: 'Decisão: manter as categorias',
  decisao:
    'A área de negócio queria remover a seção. Segurei a mudança porque o site estava no ar havia seis meses, e tirar algo que as pessoas talvez já usassem criaria um novo atrito.',
  frase: 'Quem procura um ato de interesse geral não precisa mais buscar.',
}
const altGrafico = 'Gráfico: destaques já levam 29% dos acessos aos atos, quase o mesmo que a busca'

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <p className={s.stat}>
      <span className={s.statValue}>{value}</span>
      <span className={s.statLabel}>{label}</span>
    </p>
  )
}

function Fig({ src, alt, caption, className }: { src: string; alt: string; caption?: string; className?: string }) {
  return (
    <figure className={`${s.fig} ${className ?? ''}`}>
      <img src={src} alt={alt} loading="lazy" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

/* A: grid de 12 colunas. Rótulo fixo à esquerda, texto no meio, números na margem. */
function VariantA() {
  return (
    <div className={s.a}>
      <section className={s.aRow}>
        <h2 className={s.aLabel}>{T.h}</h2>
        <p className={`${s.aText} ${s.lead}`}>{T.intro}</p>
      </section>

      <section className={s.aRow}>
        <h3 className={s.aLabel}>Destaques</h3>
        <div className={s.aText}>
          <p>{T.destaques1}</p>
          <p>{T.destaques2}</p>
        </div>
        <div className={s.aAside}>
          <Stat value="29%" label="dos acessos aos atos vêm dos destaques" />
          <Stat value="34%" label="entre usuários externos: a principal porta de entrada" />
        </div>
        <Fig className={s.aWide} src={imgGrafico} alt={altGrafico} caption={`${T.fonte} ${T.nota}`} />
      </section>

      <section className={s.aRow}>
        <h3 className={s.aLabel}>Favoritos</h3>
        <div className={s.aText}>
          <p>{T.favoritos}</p>
        </div>
        <div className={s.aAside}>
          <Callout title={T.decisaoT} tone="highlight">
            <p>{T.decisao}</p>
          </Callout>
        </div>
        <div className={`${s.aWide} ${s.pair}`}>
          <Fig src={imgHome} alt="Home com destaques" />
          <Fig src={imgPopover} alt="Proposta: popover de subcategorias" />
        </div>
      </section>
    </div>
  )
}

/* B: coluna estreita centrada, interrompida por faixas que ocupam a tela toda. */
function VariantB() {
  return (
    <div className={s.b}>
      <div className={s.bCol}>
        <Label>{T.h}</Label>
        <p className={s.lead}>{T.intro}</p>
        <h3>Destaques</h3>
        <p>{T.destaques1}</p>
      </div>

      <section className={s.band}>
        <p className={s.bandQuote}>{T.frase}</p>
        <div className={s.bandStats}>
          <Stat value="29%" label="dos acessos aos atos" />
          <Stat value="34%" label="entre usuários externos" />
        </div>
        <Fig className={s.bandFig} src={imgGrafico} alt={altGrafico} />
      </section>

      <div className={s.bCol}>
        <p>{T.destaques2}</p>
        <p className={s.muted}>{`${T.fonte} ${T.nota}`}</p>
        <h3>Favoritos</h3>
        <p>{T.favoritos}</p>
      </div>

      <div className={s.strip}>
        <Fig src={imgHome} alt="Home com destaques" />
        <Fig src={imgCards} alt="Resultados com novos cards" />
        <Fig src={imgPopover} alt="Proposta: popover de subcategorias" />
      </div>

      <div className={s.bCol}>
        <Callout title={T.decisaoT} tone="highlight">
          <p>{T.decisao}</p>
        </Callout>
      </div>
    </div>
  )
}

/* C: largura total alinhada à esquerda; texto e mídia lado a lado, alternando. */
function VariantC() {
  return (
    <div className={s.c}>
      <Label>{T.h}</Label>
      <p className={s.cLead}>{T.intro}</p>

      <section className={s.split}>
        <div className={s.splitText}>
          <h3>Destaques</h3>
          <p>{T.destaques1}</p>
          <p>{T.destaques2}</p>
          <Stat value="29%" label="dos acessos aos atos vêm dos destaques" />
        </div>
        <Fig src={imgGrafico} alt={altGrafico} caption={T.fonte} />
      </section>

      <section className={`${s.split} ${s.splitReverse}`}>
        <div className={s.splitText}>
          <h3>Favoritos</h3>
          <p>{T.favoritos}</p>
          <Callout title={T.decisaoT} tone="highlight">
            <p>{T.decisao}</p>
          </Callout>
        </div>
        <Fig src={imgHome} alt="Home com destaques" />
      </section>

      <Fig
        className={s.cFull}
        src={imgPopover}
        alt="Proposta: popover de subcategorias"
        caption="Próxima melhoria: popover de subcategorias no estilo de diretório."
      />
    </div>
  )
}

const DETALHES: Record<string, string> = {
  link: 'Favoritos do navegador, atalhos e links colados: quem já sabe exatamente qual ato quer.',
  destaques: 'Só 1,1 ponto atrás do link direto, sem digitar nada. Entre os externos, sobe para 34%.',
  busca: 'Já não é a principal porta: os destaques passaram a busca em 0,5 ponto.',
  outros: 'Categorias, Teams, portal da SEFA e outros sites somados.',
}
const origemData: BarChartData = {
  ...origem,
  total: 14322,
  totalRotulo: 'acessos a atos',
  itens: origem.itens.map((i) => ({ ...i, detalhe: DETALHES[i.id] })),
}
const voltaData = volta as LineChartData

const MARCOS = timeline.marcos as TimelineMilestone[]

/** Bloco da D: texto à esquerda, destaque (número) alinhado na margem direita. */
function Block({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className={s.dBlock}>
      <div className={s.dText}>{children}</div>
      {aside && <div className={s.dAside}>{aside}</div>}
    </div>
  )
}

const FILLER =
  'Texto de exemplo para dar altura à seção e testar o índice flutuante. No case de verdade entra o conteúdo do MDX, sem mudança no texto.'

/* D: a A com menos peças. Uma grade só: índice | texto | destaques. */
function VariantD() {
  return (
    <>
      <CaseHero
        title="Busca Legislação"
        summary="Como um portal de atos normativos da SEFA/PA passou de ‘não acho nada’ a porta de entrada, com busca, destaques e favoritos."
        metricsLabel="Resultados"
        metrics={[
          { value: '\u221230%', label: 'volta ao site antigo entre servidores (ago–nov/2026)' },
          { value: '\u221242%', label: 'volta ao site antigo entre usuários externos' },
          { value: '29%', label: 'dos acessos a atos chegam pelos destaques' },
          { value: '7.900', label: 'atos publicados' },
        ]}
        meta={[
          { label: 'Cliente', value: 'SEFA/PA' },
          { label: 'Papel', value: 'Product designer' },
          { label: 'Período', value: '2025–2026' },
        ]}
      />

      <div className={s.d}>
        <aside className={s.dToc}>
          <CaseTimeline milestones={MARCOS} label="Linha do tempo" containerId="lab-body" nowLabel="Hoje" />
        </aside>

        <div className={s.dBody} id="lab-body">
          <section id={sectionId('Discovery')} className={s.dSection}>
            <h2>Discovery</h2>
            <Block>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
            </Block>
          </section>

          <section id={sectionId('Lançamento')} className={s.dSection}>
            <h2>Lançamento</h2>
            <Block>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
            </Block>
          </section>

          <section id={sectionId('O choque com a realidade')} className={s.dSection}>
            <h2>O choque com a realidade</h2>
            <Block>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
            </Block>
          </section>

          <section id={sectionId('A busca passou por três modelos')} className={s.dSection}>
            <h2>A busca passou por três modelos</h2>
            <Block>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
            </Block>
          </section>

          <section id={sectionId('Encurtar o caminho até o ato')} className={s.dSection}>
            <h2>{T.h}</h2>
            <Block>
              <p className={s.lead}>{T.intro}</p>
            </Block>

            <Block aside={<Stat value="29%" label="dos acessos aos atos vêm dos destaques" />}>
              <h3>Destaques</h3>
              <p>{T.destaques1}</p>
              <p>{T.destaques2}</p>
            </Block>

            <div className={s.dWide}>
              <BarChart data={origemData} />
            </div>

            <Block aside={<Stat value="34%" label="dos usuários externos entram pelos destaques" />}>
              <h3>Favoritos</h3>
              <p>{T.favoritos}</p>
            </Block>

            <Block
              aside={
                <Callout title={T.decisaoT} tone="highlight">
                  <p>{T.decisao}</p>
                </Callout>
              }
            >
              <Fig
                src={imgPopover}
                alt="Proposta: popover de subcategorias"
                caption="Próxima melhoria: popover de subcategorias no estilo de diretório."
              />
            </Block>
          </section>

          <section id={sectionId('Resultados')} className={s.dSection}>
            <h2>Resultados</h2>
            <Block aside={<Stat value="−42%" label="volta ao site antigo entre usuários externos" />}>
              <p>
                Com destaques, favoritos e as mudanças nos filtros no ar, a volta ao site antigo cai mês a mês nos dois
                perfis desde agosto, quando começamos a medir.
              </p>
            </Block>
            <div className={s.dWide}>
              <LineChart data={voltaData} />
            </div>
            <Block>
              <p>{FILLER}</p>
            </Block>
          </section>

          <section id={sectionId('Próximos passos')} className={s.dSection}>
            <h2>Próximos passos</h2>
            <Block>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
              <p>{FILLER}</p>
            </Block>
          </section>
        </div>
      </div>
    </>
  )
}

export function LayoutLabPage() {
  const [params, setParams] = useSearchParams()
  const v = (['a', 'b', 'c', 'd'].includes(params.get('v') ?? '') ? params.get('v') : 'd') as Variant
  const current = VARIANTS.find((x) => x.id === v)!

  return (
    <PageLayout>
      <div className={s.switcher} role="group" aria-label="Proposta de layout">
        {VARIANTS.map((x) => (
          <button key={x.id} type="button" aria-pressed={x.id === v} onClick={() => setParams({ v: x.id })}>
            {x.name}
          </button>
        ))}
        <span className={s.switcherRef}>{current.ref}</span>
      </div>
      <div className={s.clip}>
        <article className={s.page}>
          {v === 'd' && <VariantD />}
          {v === 'a' && <VariantA />}
          {v === 'b' && <VariantB />}
          {v === 'c' && <VariantC />}
        </article>
      </div>
    </PageLayout>
  )
}
