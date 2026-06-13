"use client";
import { useState } from "react";
import { COUNTRIES } from "@/lib/data";

export default function Distributor() {
  const [country, setCountry] = useState("");

  return (
    <section className="section section--tight" id="distributor" aria-label="Distributors">
      <div className="container">
        <div className="dist reveal">
          <svg className="dist__deco" viewBox="0 0 120 120" fill="none" aria-hidden="true">
            <path d="M60 6 L106 20 V58 C106 86 86 104 60 114 C34 104 14 86 14 58 V20 Z" stroke="#00a3e0" strokeWidth="2" />
            <path d="M60 20 L60 100 M30 40 L90 40" stroke="#00a3e0" strokeWidth="2" opacity="0.6" />
          </svg>
          <div>
            <span className="eyebrow">Where to buy</span>
            <h3 style={{ marginTop: 12 }}>Find a distributor in your country</h3>
            <p>
              Norden is sold worldwide through a network of trusted partners. Pick your
              country to see the official distributor who supplies your local dealers.
            </p>
          </div>
          <div className="dist__form">
            <label htmlFor="country">Select your country</label>
            <div className="selectwrap">
              <select id="country" value={country} onChange={(e) => setCountry(e.target.value)}>
                <option value="">Choose a country…</option>
                {COUNTRIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            {country && (
              <div className="dist__result">
                <b>{country}</b> — Norden Distribution {country.split(" ")[0]} · Contact your
                national partner for authorized dealers, pricing and availability.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
