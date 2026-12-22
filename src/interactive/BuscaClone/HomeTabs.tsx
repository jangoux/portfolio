import { useState } from "react";
import { Icon } from "./Icon";
import { emptyFilters, type BuscaClone, type Filters } from "./types";
import styles from "./BuscaClone.module.css";

/** As abas da home como estão no ar: Destaques, Categorias e Últimas publicações. */
export function HomeTabs({
  data,
  onSearch,
}: {
  data: BuscaClone;
  onSearch?: (f: Filters) => void;
}) {
  const { ui } = data;
  const [tab, setTab] = useState(0);
  const [more, setMore] = useState<string[]>([]);
  const search = (f: Filters) => onSearch?.(f);
  return (
    <>
      <div className={styles.tabs} role="tablist">
        {ui.abas3.map((a, i) => (
          <button
            key={a}
            type="button"
            role="tab"
            aria-selected={tab === i}
            className={styles.tab}
            onClick={() => setTab(i)}
          >
            {a}
          </button>
        ))}
      </div>

      <div role="tabpanel">
        {tab === 0 && (
          <ul role="list" className={styles.highlightGrid}>
            {data.destaquesGrupos.map((g) => {
              const isMore = more.includes(g.titulo);
              return (
                <li key={g.titulo} className={styles.hlGroup}>
                  <p className={styles.hlTitle}>
                    {g.titulo} <span>({g.total})</span>
                  </p>
                  <ul role="list" className={styles.hlList}>
                    {g.itens.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                  {g.total > g.itens.length && (
                    <button
                      type="button"
                      className={styles.hlMore}
                      aria-expanded={isMore}
                      onClick={() =>
                        setMore((m) =>
                          isMore
                            ? m.filter((x) => x !== g.titulo)
                            : [...m, g.titulo],
                        )
                      }
                    >
                      {isMore
                        ? ui.verMenosItens
                        : `${ui.verMaisItens} (${g.total - g.itens.length} ${ui.itens})`}{" "}
                      <Icon name="chevron" size={14} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {tab === 1 &&
          data.esferas3.map((e) => (
            <div key={e.nome} className={styles.sphere}>
              <p className={styles.sphereName} data-color={e.cor}>
                {e.nome}
              </p>
              <ul role="list" className={styles.catGrid}>
                {e.itens.map(([nome, icon]) => (
                  <li key={nome + icon}>
                    <button
                      type="button"
                      className={styles.cat}
                      onClick={() =>
                        search({
                          ...emptyFilters,
                          tipo: `${e.nome === "CGIBS" ? "CGIBS" : e.nome[0] + e.nome.slice(1).toLowerCase()}|${nome}|`,
                        })
                      }
                    >
                      <span className={styles.catIcon}>
                        <Icon name={icon} size={18} />
                      </span>
                      <span className={styles.catName}>{nome}</span>
                      <Icon name="chevronRight" size={16} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        {tab === 2 && (
          <>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>{ui.colData}</th>
                  <th>{ui.colAto}</th>
                  <th>{ui.colEsfera}</th>
                  <th>{ui.colTipo}</th>
                  <th>{ui.colSub}</th>
                </tr>
              </thead>
              <tbody>
                {data.ultimas.map(([d, ato, esf, tipo, sub]) => (
                  <tr key={ato}>
                    <td>{d}</td>
                    <td className={styles.tableLink}>{ato}</td>
                    <td>{esf}</td>
                    <td>{tipo}</td>
                    <td>{sub}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className={styles.seeAll}>
              <span>{ui.verTodas}</span>
            </p>
          </>
        )}
      </div>
    </>
  );
}
