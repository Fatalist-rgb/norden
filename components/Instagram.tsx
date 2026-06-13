import { Instagram as IgIcon } from "./Icons";

const SHOTS = [
  "/img/cat-sport.jpg",
  "/img/news-3.jpg",
  "/img/cat-hunting.jpg",
  "/img/news-4.jpg",
  "/img/cat-tactical.jpg",
  "/img/athlete.jpg",
  "/img/news-1.png",
  "/img/cat-reloading.png",
  "/img/news-2.png",
  "/img/cat-sport.jpg",
  "/img/cat-hunting.jpg",
  "/img/news-4.jpg",
];

export default function InstagramFeed() {
  return (
    <section className="section section--tight" aria-label="Instagram">
      <div className="container">
        <div className="ig-head reveal">
          <span className="eyebrow">@norden_ammunition</span>
          <h3 style={{ marginTop: 10 }}>Norden on Instagram</h3>
          <a href="#footer">
            <IgIcon style={{ width: 16, height: 16 }} /> Follow us
          </a>
        </div>
        <div className="ig-grid reveal">
          {SHOTS.map((s, i) => (
            <a className="ig-cell" href="#footer" key={i} aria-label="Instagram post">
              <img src={s} alt="" loading="lazy" />
              <span className="ig-ic"><IgIcon style={{ width: 24, height: 24 }} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
