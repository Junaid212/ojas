// Generates the reusable leaf SVG assets used across the whole site (hero, scroll transition, about, floating botanicals).
import fs from "fs";
const OUT = new URL("../public/leaves/", import.meta.url);
fs.mkdirSync(OUT, { recursive: true });

const species = [
  { id: "tulsi",   W: 33, k: 0.78, m: 0.75, asym: 0.06, bend: 4,  serr: [9, 0.05],  dark: "#2c5a36", mid: "#4c7a3f", light: "#8db160", vein: "#c9dba0" },
  { id: "neem",    W: 17, k: 0.95, m: 0.9,  asym: 0.1,  bend: 7,  serr: [15, 0.12], dark: "#2a5233", mid: "#4f7a3a", light: "#92b061", vein: "#d3e2a8" },
  { id: "betel",   W: 40, k: 0.55, m: 0.7,  asym: 0.04, bend: 3,  serr: [0, 0],     dark: "#1f4a30", mid: "#3d6b3a", light: "#79a055", vein: "#bcd391" },
  { id: "curry",   W: 22, k: 0.85, m: 0.8,  asym: 0.14, bend: -6, serr: [0, 0],     dark: "#35602f", mid: "#5f8a3d", light: "#a2bd6b", vein: "#d9e6ae" },
  { id: "bay",     W: 26, k: 0.9,  m: 1.1,  asym: 0.02, bend: 5,  serr: [0, 0],     dark: "#1d4430", mid: "#355f3a", light: "#668f52", vein: "#a9c68a" },
  { id: "moringa", W: 29, k: 1.05, m: 0.6,  asym: 0.08, bend: -4, serr: [0, 0],     dark: "#3a6234", mid: "#6a8f43", light: "#a9c470", vein: "#dce8b4" },
];

const f = (n) => n.toFixed(1);
function outline(s, side) {
  const pts = [];
  const N = 70;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    let w = s.W * Math.pow(Math.sin(Math.PI * Math.pow(t, s.k)), s.m);
    if (s.serr[0]) w *= 1 + s.serr[1] * Math.abs(Math.sin(t * s.serr[0] * Math.PI)) * Math.sin(Math.PI * t) ;
    const asym = side === "L" ? 1 + s.asym : 1 - s.asym;
    const cx = 50 + s.bend * Math.sin(Math.PI * t);
    const x = side === "L" ? cx - w * asym : cx + w * asym;
    const y = 196 - t * 190;
    pts.push([x, y]);
  }
  return pts;
}
function mid(s) {
  const pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40; pts.push([50 + s.bend * Math.sin(Math.PI * t), 196 - t * 190]); }
  return pts;
}
const poly = (p) => p.map((q, i) => (i ? "L" : "M") + f(q[0]) + " " + f(q[1])).join(" ");

for (const s of species) {
  const L = outline(s, "L"), R = outline(s, "R"), M = mid(s);
  const leftPath = poly(L) + " " + M.slice().reverse().map((q) => "L" + f(q[0]) + " " + f(q[1])).join(" ") + "Z";
  const rightPath = poly(R) + " " + M.slice().reverse().map((q) => "L" + f(q[0]) + " " + f(q[1])).join(" ") + "Z";
  let veins = "";
  const n = s.id === "neem" ? 9 : 7;
  for (let i = 1; i <= n; i++) {
    const t = 0.1 + (i / (n + 1)) * 0.78;
    const t2 = Math.min(0.97, t + 0.16);
    const idx = Math.round(t * 40);
    const m0 = M[idx];
    const l = L[Math.round(t2 * 70)], r = R[Math.round(t2 * 70)];
    const lx = m0[0] + (l[0] - m0[0]) * 0.86, ly = l[1] + 6, rx = m0[0] + (r[0] - m0[0]) * 0.86, ry = r[1] + 6;
    veins += `<path d="M${f(m0[0])} ${f(m0[1])} Q${f((m0[0] + lx) / 2)} ${f(m0[1] - 2)} ${f(lx)} ${f(ly)}"/><path d="M${f(m0[0])} ${f(m0[1])} Q${f((m0[0] + rx) / 2)} ${f(m0[1] - 2)} ${f(rx)} ${f(ry)}"/>`;
  }
  const stem = `M50 ${196} Q${f(50 - s.bend * 0.3)} 203 ${f(50 - s.bend * 0.2)} 210`;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 214" width="100" height="214">
<defs>
<linearGradient id="a" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${s.dark}"/><stop offset="1" stop-color="${s.mid}"/></linearGradient>
<linearGradient id="b" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="${s.mid}"/><stop offset="1" stop-color="${s.light}"/></linearGradient>
<linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
</defs>
<path d="${stem}" fill="none" stroke="${s.dark}" stroke-width="2.6" stroke-linecap="round"/>
<path d="${leftPath}" fill="url(#a)"/>
<path d="${rightPath}" fill="url(#b)"/>
<path d="${leftPath}" fill="url(#g)"/><path d="${rightPath}" fill="url(#g)"/>
<g fill="none" stroke="${s.vein}" stroke-opacity=".45" stroke-width=".75" stroke-linecap="round">${veins}</g>
<path d="${poly(M)}" fill="none" stroke="${s.vein}" stroke-opacity=".75" stroke-width="1.5" stroke-linecap="round"/>
</svg>`;
  fs.writeFileSync(new URL(`leaf-${s.id}.svg`, OUT), svg);
}
console.log("leaves generated");
