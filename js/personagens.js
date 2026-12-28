/* Desenhos dos personagens, todos em SVG de 100 x 100. */
const TINTA = "#1d1a3f";
const rosto = ({ pele = "#c98a5b", roupa = "#1f8a55", x = 50, y = 0, olhos = "aberto", boca = "sorriso", s = 1, bravo = false }) => `
<g transform="translate(${x - 50 * s} ${y + 100 - 100 * s}) scale(${s})">
<path d="M14 100c0-20 14-28 36-28s36 8 36 28z" fill="${roupa}"/><path d="M41 62h18v14q-9 8-18 0z" fill="${pele}"/>
<circle cx="28" cy="47" r="5" fill="${pele}"/><circle cx="72" cy="47" r="5" fill="${pele}"/>
<path d="M28 40q0-20 22-20t22 20v8q0 22-22 22T28 48z" fill="${pele}"/>
${olhos === "aberto" ? `<circle cx="41" cy="46" r="3" fill="${TINTA}"/><circle cx="59" cy="46" r="3" fill="${TINTA}"/>` : ""}
${olhos === "fechado" ? `<path d="M37 47q4-4 8 0M55 47q4-4 8 0" fill="none" stroke="${TINTA}" stroke-width="2.4" stroke-linecap="round"/>` : ""}
${bravo ? `<path d="M35 37l11 4M65 37l-11 4" stroke="${TINTA}" stroke-width="3" stroke-linecap="round"/>` : ""}
${{ sorriso: `<path d="M41 57q9 8 18 0" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>`,
    aberta: `<path d="M40 55h20q0 11-10 11T40 55z" fill="#7d1720"/><path d="M42 55h16v3H42z" fill="#fff"/>`,
    reta: `<path d="M43 59h14" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>`,
    torta: `<path d="M43 60q8-5 15-2" fill="none" stroke="${TINTA}" stroke-width="2.6" stroke-linecap="round"/>`, nada: "" }[boca]}
</g>`;
const DESENHOS = {
  casa: () => rosto({ roupa: "#ffd21f", boca: "aberta" }) +
    `<path d="M27 41q-2-26 24-25 25 0 22 25-5-13-15-14-18 3-31 14z" fill="#3a2318"/><path d="M37 73q13 13 26 0l3 2q-16 18-32 0z" fill="#0a8a43"/>
     <path d="M88 96V44" stroke="#8a5a24" stroke-width="3"/><rect x="82" y="46" width="12" height="9" rx="3" fill="#9c3b22"/><rect x="82" y="57" width="12" height="7" rx="3" fill="#58b85e"/><rect x="82" y="66" width="12" height="9" rx="3" fill="#9c3b22"/>`,
  bicao: () => rosto({ pele: "#c98a5b", roupa: "#fff", olhos: "", boca: "torta" }) +
    `<path d="M22 80q28 9 56 0l4 6q-32 10-64 0zM15 92q35 9 70 0l1 8H14z" fill="#d8341f"/>
     <path d="M27 34q-2-24 12-24 6 0 11 4 5-4 11-4 14 0 12 24z" fill="#fff7e3"/><path d="M27 27h46v8H27z" fill="#d8341f"/><path d="M12 35q38-9 76 0 2 5-6 5-32-5-64 0-8 0-6-5z" fill="#fff7e3" stroke="#d9c79b" stroke-width="1"/>
     <path d="M32 43h16v5q0 6-8 6t-8-6zM52 43h16v5q0 6-8 6t-8-6zM46 44h8v3h-8z" fill="${TINTA}"/>
     <path d="M36 58q7-7 14-1 7-6 14 1-8 4-14 0-6 4-14 0z" fill="#3a2318"/>`,
  para: () => `<path d="M8 34Q12 2 50 2t42 32q-7-7-14 0-7-7-14 0-7-7-14 0-7-7-14 0-7-7-14 0-7-7-14 0z" fill="#0a8a43" stroke="#1d1a3f" stroke-width="1.4"/><path d="M22 34Q24 6 50 2q26 4 28 32-7-7-14 0-7-7-14 0-7-7-14 0-7-7-14 0z" fill="#ffd21f"/><path d="M36 34Q36 6 50 2q14 4 14 32-7-7-14 0-7-7-14 0z" fill="#1c4fc0"/><path d="M10 35l30 40M90 35L60 75M36 35l8 36M64 35l-8 36" stroke="${TINTA}" stroke-width="1.4"/>` +
    rosto({ pele: "#8f5a38", roupa: "#2b59c3", s: .56, boca: "reta" }) +
    `<path d="M37 68q0-13 13-13t13 13q-13-5-26 0z" fill="#e8772e"/><rect x="40" y="65" width="20" height="8" rx="4" fill="#bfe6ff" stroke="${TINTA}" stroke-width="1.6"/>`,
  vo: () => `<circle cx="50" cy="13" r="10" fill="#e9e6f2"/>` + rosto({ pele: "#d9a47a", roupa: "#8d4aa8" }) +
    `<path d="M26 45q-3-29 24-29t24 29q-8-15-24-15T26 45z" fill="#e9e6f2"/><g fill="none" stroke="${TINTA}" stroke-width="2.2"><circle cx="41" cy="46" r="7"/><circle cx="59" cy="46" r="7"/><path d="M48 46h4"/></g><g fill="#fff"><circle cx="38" cy="76" r="3"/><circle cx="46" cy="79" r="3"/><circle cx="54" cy="79" r="3"/><circle cx="62" cy="76" r="3"/></g>`,
  grude: () => rosto({ x: 32, s: .7, pele: "#8f5a38", roupa: "#e8772e", olhos: "fechado" }) + rosto({ x: 68, s: .7, pele: "#e0aa7c", roupa: "#d62828", olhos: "fechado" }) +
    `<path d="M16 59q0-17 16-17t16 17q-8-9-16-9t-16 9z" fill="#1d1208"/><path d="M52 74q-3-32 16-32t17 32q-3-20-17-21-13 1-16 21z" fill="#7a3d1d"/><path d="M50 34c-14-9-15-22-6-22 4 0 6 4 6 4s2-4 6-4c9 0 8 13-6 22z" fill="#d62828"/>`,
  rouco: () => rosto({ pele: "#c98a5b", roupa: "#2b59c3", boca: "nada" }) +
    `<path d="M27 41q-4-27 23-26 27-1 23 26-2-11-8-13-15 5-30 0-6 2-8 13z" fill="#1d1208"/><path d="M27 32h46v6H27z" fill="#d62828"/>
     <path d="M41 55l18 9M59 55l-18 9" stroke="#fff" stroke-width="4.5" stroke-linecap="round"/><path d="M84 98l-3-26" stroke="${TINTA}" stroke-width="6" stroke-linecap="round"/><circle cx="80" cy="65" r="9" fill="#a9adc0"/><path d="M72 65h16M80 57v16" stroke="#6c7088" stroke-width="1.5"/>`,
  barraco: () => `<g fill="#3a1c10"><circle cx="50" cy="26" r="22"/><circle cx="26" cy="40" r="17"/><circle cx="74" cy="40" r="17"/><circle cx="22" cy="60" r="13"/><circle cx="78" cy="60" r="13"/></g>` +
    rosto({ pele: "#a86a42", roupa: "#e23d80", bravo: true, boca: "aberta" }) + `<path d="M28 38q4-20 22-20t22 20q-10-13-22-13T28 38z" fill="#3a1c10"/><g fill="none" stroke="#ffc814" stroke-width="3"><circle cx="27" cy="59" r="6"/><circle cx="73" cy="59" r="6"/></g>`,
  cunhado: () => rosto({ x: 29, s: .68, pele: "#e0aa7c", roupa: "#2b59c3", bravo: true, boca: "reta" }) + rosto({ x: 71, s: .68, pele: "#a86a42", roupa: "#1f8a55", bravo: true, boca: "reta" }) +
    `<path d="M13 60q0-17 16-16 16-1 16 16-8-9-16-9t-16 9z" fill="#3a2318"/><path d="M56 55q15-14 30 0l3 3H53z" fill="#d62828"/><path d="M52 12l-10 16h8l-4 14 13-18h-8l5-12z" fill="#d62828"/>`,
  javou: () => rosto({ pele: "#8f5a38", roupa: "#e8772e", boca: "aberta" }) +
    `<path d="M27 38q0-23 23-23t23 23z" fill="#1f8a55"/><path d="M50 32h36q3 6-4 6H50z" fill="#166b41"/><path d="M86 92q8-12 4-26" stroke="#8f5a38" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M84 62l-4-9M89 60v-11M94 62l4-9" stroke="#8f5a38" stroke-width="4" stroke-linecap="round"/>`,
  coxinha: () => rosto({ pele: "#d9a47a", roupa: "#9fd3ea" }) +
    `<path d="M29 32q-9-4-5-13 6-9 14-4 5-10 14-9 9-1 13 8 11-3 12 7 0 9-7 11z" fill="#fff" stroke="#1d1a3f" stroke-width="1.6"/><path d="M29 31h42v7H29z" fill="#d62828"/><path d="M82 54q11 17 11 27 0 10-11 10t-11-10q0-10 11-27z" fill="#d98a2b" stroke="#a8611a" stroke-width="2"/>`,
  espelho: () => rosto({ pele: "#e0aa7c", roupa: "#8d4aa8", boca: "torta" }) +
    `<path d="M27 40q-3-25 24-24 24 0 22 24-14-3-20-13-9 11-26 13z" fill="#7a3d1d"/><ellipse cx="80" cy="66" rx="13" ry="16" fill="#bfe6ff" stroke="#e8a50f" stroke-width="4"/><path d="M80 84v14" stroke="#e8a50f" stroke-width="5" stroke-linecap="round"/><path d="M74 66l8-9M78 73l8-9" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`,
  pave: () => rosto({ pele: "#e0aa7c", roupa: "#e8772e", olhos: "fechado", boca: "aberta" }) +
    `<path d="M27 47q-3-12 2-17 2 7 1 17zM73 47q3-12-2-17-2 7-1 17z" fill="#77718f"/><path d="M35 55q8-8 15-2 7-6 15 2-8 3-15-1-7 4-15 1z" fill="#77718f"/>
     <path d="M20 84h60l-5 14H25z" fill="#fff"/><path d="M22 84h56v-5q-28-8-56 0z" fill="#fff3cf"/><path d="M23 88h54l-1 4H24z" fill="#7a3d1d"/><circle cx="50" cy="75" r="4" fill="#d62828"/>`,
};
const desenho = (k, cls = "") => `<svg class="boneco ${cls}" viewBox="0 0 100 100" aria-hidden="true">${DESENHOS[k]()}</svg>`;

/* Jogadores: iniciais sobre uma cor, como nos contatos do celular (toque para trocar a cor). */
const PALETA = [
  ["#ff7a59", "#d9381e"], ["#4aa8f0", "#1565c0"], ["#4fc274", "#1b7f42"], ["#b07be8", "#7332b5"], ["#ffa733", "#c96a00"],
  ["#f56fa1", "#c2185b"], ["#35bdb5", "#0b7a75"], ["#8a95f5", "#3f4bc4"], ["#b98a68", "#7a4a2b"], ["#8d99ae", "#4a5568"],
  ["#d4b106", "#8f7200"], ["#ef5b6b", "#a3122a"], ["#5cc8ee", "#0a7fa8"], ["#9ac43c", "#557a0f"], ["#d678d8", "#94309a"],
  ["#ff9a7a", "#b84a28"], ["#6b7fd0", "#273a8a"], ["#4d9e8a", "#1d5c4d"], ["#c98a9f", "#8a3f5a"], ["#77787f", "#33343b"],
];
// "Tio Beto" vira TB. Nome único usa 1 letra, ou 2 se outra pessoa começar igual.
function iniciais(nome, todos = []) {
  const p = nome.trim().split(/\s+/).filter(Boolean), l = t => [...t][0].toUpperCase();
  if (!p.length) return "";
  if (p.length > 1) return l(p[0]) + (/^\d+$/.test(p.at(-1)) ? p.at(-1).slice(0, 2) : l(p.at(-1)));
  const igual = todos.filter(o => o.trim() && !/\s/.test(o.trim()) && l(o.trim()) === l(p[0])).length > 1;
  return igual ? l(p[0]) + [...p[0]].slice(1, 2).join("").toLowerCase() : l(p[0]);
}
function avatar(nome, cor, todos) {
  const [c1, c2] = PALETA[cor % PALETA.length], t = iniciais(nome, todos);
  return `<svg class="avatar" viewBox="0 0 100 100" aria-hidden="true" style="background:linear-gradient(${c1},${c2})"><text x="50" y="${t.length > 1 ? 65 : 68}" text-anchor="middle" font-size="${[52, 44, 36][t.length - 1] || 44}">${t.replace(/[&<>]/g, "")}</text></svg>`;
}

/* Abertura: três cartas, duas iguais e uma diferente, com o chapéu e o bigode do bicão. */
const CHAPEU = `<svg class="chapeu" viewBox="6 6 88 38" aria-hidden="true"><defs><linearGradient id="palha" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#e6d3a8"/></linearGradient></defs><path d="M27 34q-2-24 12-24 6 0 11 4 5-4 11-4 14 0 12 24z" fill="url(#palha)"/><path d="M27 26h46v9H27z" fill="#c4281a"/><path d="M27 32h46v3H27z" fill="#8f1a10"/><path d="M10 35q40-9 80 0 3 6-6 6-34-6-68 0-9 0-6-6z" fill="url(#palha)"/></svg>`;
const BIGODE = `<svg class="bigode" viewBox="34 50 32 12" aria-hidden="true"><path d="M36 58q7-7 14-1 7-6 14 1-8 4-14 0-6 4-14 0z" fill="#2a1a12"/></svg>`;
const EXEMPLOS = [["Coxinha", "Risole"], ["Samba", "Pagode"], ["Praia", "Piscina"], ["Paris", "Londres"], ["Pudim", "Quindim"], ["Violão", "Guitarra"]];
function leque() {
  const [casa, bicao] = escolher(EXEMPLOS), c = (cls, w, x = "") => `<div class="amostra ${cls}"><i></i><b>${w}</b>${x}<i></i></div>`;
  return `<div class="leque" aria-hidden="true">${c("esq", casa)}${c("dir", casa)}${c("meio", bicao, BIGODE + CHAPEU)}</div>`;
}
