import Logo from "./Logo";
import { Instagram, Facebook, XIcon, YouTube, LinkedIn } from "./Icons";

const COLS: { title: string; links: string[] }[] = [
  { title: "Purpose", links: ["Sport Shooting", "Hunting", "Reloading", "Tactical"] },
  { title: "Products", links: ["Cartridges", "Bullets", "Cases", "Rimfire", "APX Hunting", "Meridian Target"] },
  { title: "Support", links: ["Contact", "Newsletter", "Distributors", "Find a dealer", "Downloads", "FAQ"] },
  { title: "Company", links: ["About us", "News", "Merchandise", "Privacy policy", "Legal notice"] },
];

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <Logo light />
            <p>
              Precision ammunition, bullets and cartridge cases, engineered in the North
              for shooters who measure success in fractions of a millimetre.
            </p>
          </div>
          {COLS.map((c) => (
            <div className="footer__col" key={c.title}>
              <h4>{c.title}</h4>
              {c.links.map((l) => (
                <a href="#top" key={l}>{l}</a>
              ))}
            </div>
          ))}
        </div>
        <div className="footer__bottom">
          <p className="copy">
            © 2026 Norden Precision Oy. All rights reserved. · Designed &amp; developed by{" "}
            <a href="#top">Paliy</a>
          </p>
          <div className="socials">
            <a href="#footer" aria-label="Instagram"><Instagram /></a>
            <a href="#footer" aria-label="Facebook"><Facebook /></a>
            <a href="#footer" aria-label="X"><XIcon /></a>
            <a href="#footer" aria-label="YouTube"><YouTube /></a>
            <a href="#footer" aria-label="LinkedIn"><LinkedIn /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
