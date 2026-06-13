import { Arrow } from "./Icons";

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-label="APX hunting line">
      <div className="hero__bg">
        <img src="/img/cat-hunting.jpg" alt="" />
      </div>
      <div className="hero__grid" />
      <div className="container">
        <div className="hero__inner">
          <div>
            <span className="hero__tag"><span>APX · Expanding Hunting Line</span></span>
            <h1 className="hero__title">
              AP<em>X</em>
            </h1>
            <p className="hero__sub">
              New expanding hunting bullets and loaded ammunition — built to open on
              impact and hold their weight, shot after shot.
            </p>
            <a className="btn btn--red" href="#products">
              Discover the line <Arrow className="ar" style={{ width: 17, height: 17 }} />
            </a>
          </div>
          <div className="hero__cartridges" aria-hidden="true">
            <img src="/img/cartridge-rf.png" alt="" />
            <img src="/img/cartridge-rf.png" alt="" />
            <img src="/img/cartridge-bi.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
