import { PURPOSES } from "@/lib/data";

export default function Purpose() {
  return (
    <section className="section section--tight" id="purpose" aria-label="Purpose">
      <div className="container">
        <div className="purpose">
          {PURPOSES.map((p, i) => (
            <a
              className="pcard reveal"
              style={{ transitionDelay: `${i * 0.08}s` }}
              href="#products"
              key={p.label}
            >
              <img src={p.img} alt={p.label} loading="lazy" />
              <div className="pcard__body">
                <div className="pcard__label">{p.label}</div>
                <div className="pcard__blurb">{p.blurb}</div>
                <div className="pcard__line" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
