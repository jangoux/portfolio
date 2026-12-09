import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { SegmentedControl } from '../../components/ui/SegmentedControl'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { ease } from '../../motion/presets'
import { includesNorm, matches, type BuscaMock, type MockAto } from './types'
import styles from './SearchModels.module.css'

export interface SearchModelsProps {
  data: BuscaMock
}

/**
 * Os modelos de busca que vieram depois do MVP, funcionando com atos de exemplo. O visitante troca de
 * modelo no seletor e usa cada um; ao lado, problema, o que fizemos e impacto.
 */
export function SearchModels({ data }: SearchModelsProps) {
  const { ui, modelos, atos } = data
  const [m, setM] = useState(0)
  const reduced = useReducedMotion()
  const modelo = modelos[m]

  return (
    <section className={styles.root} data-wide aria-label={ui.trocarModelo}>
      <div className={styles.top}>
        <SegmentedControl
          label={ui.trocarModelo}
          value={m}
          onChange={setM}
          options={modelos.map((x, i) => ({ value: i, label: x.nome }))}
        />
        <span className={styles.hint}>{ui.experimente}</span>
      </div>

      <div className={styles.split}>
        <div className={styles.browser}>
          <div className={styles.chrome} aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={modelo.id}
              className={styles.screen}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: ease.enter }}
            >
              {modelo.id === 'm2' && <ModelTwo atos={atos} ui={ui} />}
              {modelo.id === 'm3' && <ModelThree atos={atos} ui={ui} />}
            </motion.div>
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.dl
            key={modelo.id}
            className={styles.facts}
            initial={reduced ? false : { opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduced ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.2, ease: ease.enter }}
          >
            <p className={styles.when}>
              <span>{modelo.data}</span> {modelo.titulo}
            </p>
            <div>
              <dt>{ui.problema}</dt>
              <dd>{modelo.problema}</dd>
            </div>
            <div>
              <dt>{ui.fizemos}</dt>
              <dd>{modelo.fizemos}</dd>
            </div>
            <div>
              <dt>{ui.impacto}</dt>
              <dd>{modelo.impacto}</dd>
            </div>
            {modelo.nota && <p className={styles.note}>{modelo.nota}</p>}
          </motion.dl>
        </AnimatePresence>
      </div>
    </section>
  )
}

type Ui = Record<string, string>

function unique<T>(xs: T[]) {
  return [...new Set(xs)]
}

/** Modelo 2: formulário com campos separados, no estilo da PGE-PA. */
function ModelTwo({ atos, ui }: { atos: MockAto[]; ui: Ui }) {
  const tipos = useMemo(() => unique(atos.map((a) => a.tipo)), [atos])
  const [tipo, setTipo] = useState('')
  const [num, setNum] = useState('')
  const [ano, setAno] = useState('')
  const [ementa, setEmenta] = useState('')
  const list = atos.filter(
    (a) => (!tipo || a.tipo === tipo) && includesNorm(a.numero, num) && includesNorm(a.ano, ano) && includesNorm(a.ementa, ementa),
  )
  return (
    <>
      <div className={styles.form}>
        <label>
          {ui.tipo}
          <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
            <option value="">{ui.todos}</option>
            {tipos.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          {ui.numero}
          <input value={num} onChange={(e) => setNum(e.target.value)} inputMode="numeric" />
        </label>
        <label>
          {ui.ano}
          <input value={ano} onChange={(e) => setAno(e.target.value)} inputMode="numeric" />
        </label>
        <label className={styles.wide}>
          {ui.ementa}
          <input value={ementa} onChange={(e) => setEmenta(e.target.value)} />
        </label>
        <span className={styles.advanced}>{ui.avancada} ▸</span>
      </div>
      <Results list={list} q={ementa || num} ui={ui} />
    </>
  )
}

/** Modelo 3: menu por tipo de ato. */
function ModelThree({ atos, ui }: { atos: MockAto[]; ui: Ui }) {
  const tipos = useMemo(() => unique(atos.map((a) => a.tipo)), [atos])
  const [tipo, setTipo] = useState('')
  const [q, setQ] = useState('')
  const list = atos.filter((a) => (!tipo || a.tipo === tipo) && matches(a, q))
  return (
    <>
      <div className={styles.chips} role="group" aria-label={ui.tipo}>
        {['', ...tipos].map((t) => (
          <button key={t || 'todos'} type="button" className={styles.chip} aria-pressed={tipo === t} onClick={() => setTipo(t)}>
            {t || ui.todos}
          </button>
        ))}
      </div>
      <div className={styles.bar}>
        <input className={styles.input} value={q} onChange={(e) => setQ(e.target.value)} placeholder={ui.placeholder} aria-label={ui.placeholder} />
      </div>
      <Results list={list} q={q} ui={ui} />
    </>
  )
}

function Results({ list, q, ui }: { list: MockAto[]; q: string; ui: Ui }) {
  return (
    <div className={styles.results}>
      <p className={styles.count} aria-live="polite">
        {list.length} {ui.resultados}
      </p>
      {list.length === 0 && <p className={styles.empty}>{ui.vazio}</p>}
      <ul role="list">
        {list.slice(0, 4).map((a) => (
          <li key={a.id} className={styles.result}>
            <span className={styles.resultTitle}>
              {a.tipo} nº {a.numero}/{a.ano}
            </span>
            <span className={styles.resultMeta}>{a.categoria}</span>
            <span className={styles.resultText}>
              <Mark text={a.ementa} q={q} />
            </span>
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Destaca a primeira ocorrência do termo, ignorando acento e caixa. */
function Mark({ text, q }: { text: string; q: string }) {
  const t = q.trim()
  if (!t) return <>{text}</>
  const n = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
  const i = n(text).indexOf(n(t))
  if (i < 0) return <>{text}</>
  return (
    <>
      {text.slice(0, i)}
      <mark>{text.slice(i, i + t.length)}</mark>
      {text.slice(i + t.length)}
    </>
  )
}
