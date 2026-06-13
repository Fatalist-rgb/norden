import { Arrow } from "./Icons";

export default function VideoBlock() {
  return (
    <section className="section section--tight" aria-label="Video">
      <div className="container">
        <div className="video-row">
          <div className="vframe reveal" role="button" tabIndex={0} aria-label="Play testimonial">
            <img src="/img/athlete.jpg" alt="Champion shooter on the firing line" />
            <div className="vframe__play"><span className="disc" /></div>
            <div className="vframe__cap">“It gave me the consistency to win that title.”</div>
          </div>
          <div className="video-aside reveal reveal-d1">
            <span className="eyebrow">In their words</span>
            <h3 style={{ marginTop: 12 }}>From the firing line to your chamber.</h3>
            <p>
              Hear the athletes who trust Norden round after round — and see how a
              relentless focus on uniformity translates into tighter groups downrange.
            </p>
            <a className="btn btn--primary" href="#news">
              Watch on Norden TV <Arrow className="ar" style={{ width: 16, height: 16 }} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
