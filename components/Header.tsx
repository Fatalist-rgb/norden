"use client";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { NAV } from "@/lib/data";
import { Search, Pin, Arrow } from "./Icons";

export default function Header() {
  const [stuck, setStuck] = useState(false);
  const [search, setSearch] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [acc, setAcc] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer || search ? "hidden" : "";
  }, [drawer, search]);

  const close = () => setDrawer(false);

  return (
    <header className={"hdr" + (stuck ? " is-stuck" : "")} id="top">
      <div className="container">
        <div className="hdr__bar">
          <a href="#top" className="hdr__logo" aria-label="Norden home">
            <Logo />
          </a>

          <nav className="hdr__nav" aria-label="Primary">
            {NAV.map((g) => (
              <div className="navitem" key={g.label}>
                <a href={g.href}>
                  {g.label}
                  {g.children && <i className="caret" />}
                </a>
                {g.children && (
                  <div className="megamenu">
                    {g.children.map((c) => (
                      <a href={c.href} key={c.label}>
                        <span>{c.label}</span>
                        {c.badge && <span className="badge">{c.badge}</span>}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hdr__spacer" />

          <div className="hdr__tools">
            <button className="icon-btn" aria-label="Search" onClick={() => setSearch(true)}>
              <Search />
            </button>
            <a className="btn btn--primary" href="#distributor">
              <Pin className="ar" style={{ width: 16, height: 16 }} />
              Find a dealer
            </a>
            <button
              className={"hamb" + (drawer ? " is-open" : "")}
              aria-label="Menu"
              aria-expanded={drawer}
              onClick={() => setDrawer((v) => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </div>

      {/* search overlay */}
      <div className={"search-ov" + (search ? " is-open" : "")} onClick={() => setSearch(false)}>
        <form onClick={(e) => e.stopPropagation()} onSubmit={(e) => e.preventDefault()}>
          <input type="search" placeholder="Search ammunition, calibers, support…" autoFocus={search} />
          <button type="submit" className="btn btn--primary">
            <Search style={{ width: 18, height: 18 }} />
          </button>
        </form>
      </div>

      {/* mobile drawer */}
      <div className={"drawer-ov" + (drawer ? " is-open" : "")} onClick={close} />
      <aside className={"drawer" + (drawer ? " is-open" : "")} aria-hidden={!drawer}>
        <div className="drawer__head">
          <Logo />
          <button className="icon-btn" aria-label="Close" onClick={close}>✕</button>
        </div>
        <div className="drawer__body">
          {NAV.map((g, i) =>
            g.children ? (
              <div className={"macc" + (acc === i ? " is-open" : "")} key={g.label}>
                <button className="macc__top" onClick={() => setAcc(acc === i ? null : i)}>
                  {g.label}
                  <i className="caret" />
                </button>
                <div className="macc__panel">
                  <div>
                    {g.children.map((c) => (
                      <a href={c.href} key={c.label} onClick={close}>
                        {c.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="macc" key={g.label}>
                <a className="macc__top" href={g.href} onClick={close} style={{ display: "block" }}>
                  {g.label}
                </a>
              </div>
            )
          )}
          <a className="btn btn--primary" href="#distributor" onClick={close} style={{ margin: "22px 16px", justifyContent: "center" }}>
            Find a dealer <Arrow className="ar" style={{ width: 16, height: 16 }} />
          </a>
        </div>
      </aside>
    </header>
  );
}
