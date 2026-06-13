export default function Notice() {
  return (
    <section className="section section--tight" aria-label="Authenticity">
      <div className="container">
        <div className="notice reveal">
          <div className="notice__media">
            <svg className="notice__shield" viewBox="0 0 120 120" fill="none" aria-hidden="true">
              <path d="M60 6 L106 20 V58 C106 86 86 104 60 114 C34 104 14 86 14 58 V20 Z" fill="#fff" opacity="0.08" />
              <path d="M60 6 L106 20 V58 C106 86 86 104 60 114 C34 104 14 86 14 58 V20 Z" stroke="#00a3e0" strokeWidth="2.5" />
              <path d="M42 60 l13 13 24 -27" stroke="#00a3e0" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="notice__body">
            <h3>Buy genuine Norden — only from authorized dealers</h3>
            <p>
              Because our ammunition is in high demand, our name occasionally attracts
              sellers who have no connection to us. We want every shooter to receive
              exactly what they paid for.
            </p>
            <p>
              Be wary of online shops that claim to ship Norden products directly from
              the factory, or that you cannot verify. <strong>If a store is not a listed,
              authorized dealer, do not order from it</strong> — a genuine dealer always
              publishes clear contact details.
            </p>
            <p>Any misuse of our brand and related rights is met with legal action.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
