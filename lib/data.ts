// All content below is original copy authored for the fictional "Norden" brand.
// Real-world caliber designations (.22 LR, .223 Rem, etc.) are industry-standard
// technical specifications, not brand marks.

export type MenuItem = { label: string; href: string; badge?: string };
export type MenuGroup = { label: string; href: string; children?: MenuItem[] };

export const NAV: MenuGroup[] = [
  {
    label: "Purpose",
    href: "#purpose",
    children: [
      { label: "Sport Shooting", href: "#purpose" },
      { label: "Hunting", href: "#purpose" },
      { label: "Reloading", href: "#purpose" },
      { label: "Tactical", href: "#purpose" },
    ],
  },
  {
    label: "Products",
    href: "#products",
    children: [
      { label: "Cartridges", href: "#products" },
      { label: "Bullets", href: "#products" },
      { label: "Cases", href: "#products" },
      { label: "Rimfire", href: "#products" },
      { label: "APX Hunting bullets & ammo", href: "#hero", badge: "NEW" },
      { label: "Meridian Target bullets & ammo", href: "#products", badge: "NEW" },
    ],
  },
  {
    label: "News",
    href: "#news",
    children: [{ label: "All articles", href: "#news" }],
  },
  {
    label: "Support",
    href: "#distributor",
    children: [
      { label: "Contact", href: "#distributor" },
      { label: "Newsletter", href: "#distributor" },
      { label: "Distributors", href: "#distributor" },
      { label: "Find a dealer", href: "#distributor" },
      { label: "Downloads & press", href: "#distributor" },
      { label: "Rimfire test shooting", href: "#distributor" },
      { label: "Norden Club", href: "#distributor" },
      { label: "Hunt app", href: "#distributor" },
      { label: "Ballistics app", href: "#distributor" },
      { label: "FAQ", href: "#distributor" },
    ],
  },
  { label: "Merchandise", href: "#footer" },
  {
    label: "More",
    href: "#footer",
    children: [
      { label: "About us", href: "#footer" },
      { label: "Privacy policy", href: "#footer" },
      { label: "Legal notice", href: "#footer" },
      { label: "Contests & giveaways", href: "#footer" },
    ],
  },
];

export type Purpose = { label: string; blurb: string; img: string };
export const PURPOSES: Purpose[] = [
  { label: "Sport Shooting", blurb: "Match-grade consistency for the firing line.", img: "/img/cat-sport.jpg" },
  { label: "Hunting", blurb: "Clean, dependable terminal performance in the field.", img: "/img/cat-hunting.jpg" },
  { label: "Reloading", blurb: "Premium brass and bullets built to be loaded again.", img: "/img/cat-reloading.png" },
  { label: "Tactical", blurb: "Repeatable precision when the shot has to count.", img: "/img/cat-tactical.jpg" },
];

export type NewsItem = { title: string; date: string; img: string; tag: string };
export const NEWS: NewsItem[] = [
  {
    title: "Norden Rimfire Cup: the second qualifier opens this weekend in Laakso",
    date: "June 5, 2026",
    tag: "Competition",
    img: "/img/news-1.png",
  },
  {
    title: "Karl Vendt takes silver in the F-T/R class at the Northern Long-Range Finale",
    date: "June 2, 2026",
    tag: "Long Range",
    img: "/img/news-2.png",
  },
  {
    title: "Team Norden does it again — a second 300m National Championship this season",
    date: "May 29, 2026",
    tag: "Championship",
    img: "/img/news-3.jpg",
  },
  {
    title: "Erik Sundgren sweeps every relay to win the 2026 Norden Super Shoot",
    date: "May 28, 2026",
    tag: "Benchrest",
    img: "/img/news-4.jpg",
  },
];

export type Product = {
  id: string;
  name: string;
  caliber: string;
  weight?: string;
  no: string;
  img: string;
  type: string; // product type
  purpose: string;
  ammo: "Rimfire" | "Centerfire" | "Handgun";
};

// Coined product-line names; specs are standard technical figures.
export const PRODUCTS: Product[] = [
  { id: "p1", name: ".22 LR / Meridian SLR", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420167", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p2", name: ".22 LR / Meridian LR", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420168", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p3", name: ".22 LR / Core-X", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420163", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p4", name: ".22 LR / Exact", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420161", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p5", name: ".22 LR / Aurum+", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420162", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p6", name: ".22 LR / Polar", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420166", img: "/img/cartridge-bi.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Rimfire" },
  { id: "p7", name: ".22 LR / Regent", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420164", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Handgun" },
  { id: "p8", name: ".22 LR / Olympia", caliber: ".22 LR", weight: "2.59 g (40 gr)", no: "420165", img: "/img/cartridge-rf.png", type: "Factory-loaded cartridge", purpose: "Sport shooting", ammo: "Handgun" },
  { id: "p9", name: ".222 Remington case", caliber: ".222 Rem.", no: "4PH5002", img: "/img/cartridge-rf.png", type: "Case", purpose: "Reloading", ammo: "Centerfire" },
  { id: "p10", name: ".223 Remington case", caliber: ".223 Rem.", no: "4PH5003", img: "/img/cartridge-rf.png", type: "Case", purpose: "Reloading", ammo: "Centerfire" },
  { id: "p11", name: ".220 Russian case", caliber: ".220 Russian", no: "4PH5013", img: "/img/cartridge-rf.png", type: "Case", purpose: "Reloading", ammo: "Centerfire" },
  { id: "p12", name: ".22-250 Remington case", caliber: ".22-250 Rem.", no: "4PH5001", img: "/img/cartridge-rf.png", type: "Case", purpose: "Reloading", ammo: "Centerfire" },
];

export const FILTERS = {
  "Product type": ["Bullet", "Case", "Factory-loaded cartridge", "Hunting ammunition", "Hunting bullet", "Sport shooting ammunition", "Tactical ammunition"],
  Purpose: ["Hunting", "Reloading", "Sport shooting", "Tactical"],
  "Ammunition type": ["Centerfire", "Handgun", "Rimfire"],
  Caliber: [".22 LR", ".222 Rem.", ".223 Rem.", ".220 Russian", ".22-250 Rem.", "6 mm Creedmoor", "6.5 Creedmoor", "6.5×55 Swedish", ".308 Win.", ".300 Norden Mag.", ".338 Norden Mag."],
};

export const COUNTRIES = [
  "Austria", "Belgium", "Canada", "Czech Republic", "Denmark", "Estonia", "Finland", "France",
  "Germany", "Hungary", "Italy", "Netherlands", "Norway", "Poland", "Spain", "Sweden",
  "Switzerland", "United Kingdom", "United States",
];
