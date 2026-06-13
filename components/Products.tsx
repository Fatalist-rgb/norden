"use client";
import { useMemo, useState } from "react";
import { PRODUCTS, FILTERS } from "@/lib/data";

const FIELD: Record<string, "type" | "purpose" | "ammo" | "caliber"> = {
  "Product type": "type",
  Purpose: "purpose",
  "Ammunition type": "ammo",
  Caliber: "caliber",
};
const PAGE_SIZE = 9;

export default function Products() {
  const [open, setOpen] = useState<Record<string, boolean>>({
    "Product type": true,
    Purpose: true,
    "Ammunition type": true,
    Caliber: false,
  });
  const [sel, setSel] = useState<Record<string, Set<string>>>({});
  const [page, setPage] = useState(1);

  const toggle = (group: string, val: string) => {
    setSel((prev) => {
      const next = { ...prev };
      const s = new Set(next[group] ?? []);
      s.has(val) ? s.delete(val) : s.add(val);
      next[group] = s;
      return next;
    });
    setPage(1);
  };

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) =>
      Object.entries(sel).every(([group, set]) => {
        if (!set || set.size === 0) return true;
        return set.has(String(p[FIELD[group]]));
      })
    );
  }, [sel]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const view = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const activeCount = Object.values(sel).reduce((a, s) => a + (s?.size ?? 0), 0);

  return (
    <section className="section products-wrap" id="products" aria-label="Products">
      <div className="container">
        <div className="sec-head reveal" style={{ marginBottom: 30 }}>
          <div>
            <span className="eyebrow">The range</span>
            <h2 style={{ marginTop: 10 }}>Our products</h2>
          </div>
          <span className="lead" style={{ fontSize: 15 }}>
            {filtered.length} {filtered.length === 1 ? "product" : "products"}
          </span>
        </div>

        <div className="products-grid">
          {/* filter rail */}
          <aside className="filters reveal" aria-label="Filters">
            <div className="filters__head">
              Filter
              {activeCount > 0 && <span style={{ color: "var(--cyan-2)" }}>{activeCount} active</span>}
            </div>
            {Object.entries(FILTERS).map(([group, vals]) => (
              <div className={"facc" + (open[group] ? " is-open" : "")} key={group}>
                <button className="facc__top" onClick={() => setOpen((o) => ({ ...o, [group]: !o[group] }))}>
                  {group}
                  <i className="caret" />
                </button>
                <div className="facc__panel">
                  <div>
                    <div className="facc__list">
                      {vals.map((v) => (
                        <label className="fchk" key={v}>
                          <input
                            type="checkbox"
                            checked={sel[group]?.has(v) ?? false}
                            onChange={() => toggle(group, v)}
                          />
                          {v}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <button className="btn btn--ghost filters__reset" onClick={() => { setSel({}); setPage(1); }} style={{ width: "calc(100% - 40px)", justifyContent: "center" }}>
              Reset all filters
            </button>
          </aside>

          {/* grid */}
          <div>
            <div className="plist">
              {view.map((p) => (
                <article className="pitem reveal" key={p.id}>
                  <div className="pitem__img">
                    <span className="pitem__no">No. {p.no}</span>
                    <label className="pitem__cmp"><input type="checkbox" /> Compare</label>
                    <img src={p.img} alt={p.name} loading="lazy" />
                  </div>
                  <div className="pitem__body">
                    <h2 className="pitem__title">{p.name}</h2>
                    <p className="pitem__spec">
                      Caliber {p.caliber}
                      {p.weight && <><br />Bullet weight {p.weight}</>}
                    </p>
                  </div>
                </article>
              ))}
              {view.length === 0 && (
                <div className="plist-empty">No products match those filters. Try resetting.</div>
              )}
            </div>

            {pages > 1 && (
              <div className="pager">
                <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                  <button key={n} className={n === page ? "is-active" : ""} onClick={() => setPage(n)}>
                    {n}
                  </button>
                ))}
                <button onClick={() => setPage((p) => Math.min(pages, p + 1))} disabled={page === pages}>›</button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
