import { NEWS } from "@/lib/data";
import { Arrow } from "./Icons";

export default function News() {
  return (
    <section className="section" id="news" aria-label="Latest news">
      <div className="container">
        <div className="sec-head reveal">
          <div>
            <span className="eyebrow">From the range</span>
            <h2 style={{ marginTop: 10 }}>Latest news</h2>
          </div>
          <a className="link" href="#news">
            All articles <Arrow className="ar" style={{ width: 16, height: 16 }} />
          </a>
        </div>
        <div className="news">
          {NEWS.map((n, i) => (
            <a className="ncard reveal" style={{ transitionDelay: `${i * 0.07}s` }} href="#news" key={n.title}>
              <div className="ncard__img">
                <img src={n.img} alt="" loading="lazy" />
                <span className="ncard__tag">{n.tag}</span>
              </div>
              <div className="ncard__body">
                <span className="ncard__date">{n.date}</span>
                <h3 className="ncard__title">{n.title}</h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
