/*
  REGRAS DO JOGO (sem nada de tela aqui).
  papel: "casa" (Da Casa) | "bicao" (Bicão) | "para" (Paraquedista)
*/
const PAPEIS = {
  casa:  { nome: "Da Casa", plural: "Da Casa", pontos: 2, oque: "Todos recebem a mesma palavra. Ganham quando botam para fora todos os bicões e paraquedistas." },
  bicao: { nome: "Bicão", plural: "Bicões", pontos: 10, oque: "Entrou na festa sem convite: recebe uma palavra parecida, mas diferente, e nem sabe que é o bicão. Ganha se ficar até o fim." },
  para:  { nome: "Paraquedista", plural: "Paraquedistas", pontos: 6, oque: "Caiu de paraquedas na conversa: não recebe palavra nenhuma e precisa improvisar. Ganha se ficar até o fim ou se acertar a palavra da casa quando for descoberto." },
};

const ESPECIAIS = {
  vo:      { nome: "A Vó", min: 3, publico: true, oque: "A palavra final é dela. Se a votação empatar, é a Vó quem decide quem sai, mesmo que ela já tenha saído do jogo." },
  grude:   { nome: "Casal Grude", min: 5, dupla: true, oque: "Dois jogadores não se desgrudam: se um sai, o outro sai junto. Podem ser de lados diferentes." },
  rouco:   { nome: "Rouco do Karaokê", min: 3, porRodada: true, oque: "A cada rodada, alguém sorteado perdeu a voz e só pode descrever a palavra com mímica." },
  barraco: { nome: "Barraqueiro", min: 5, oque: "Não sai calado: quando é eliminado, arma um barraco e leva outra pessoa junto." },
  cunhado: { nome: "Os Cunhados", min: 5, dupla: true, oque: "Rixa secreta entre dois jogadores. O primeiro que sair perde 2 pontos e o outro ganha 2." },
  javou:   { nome: "Já-Vou-Indo", min: 3, oque: "Diz que vai embora e não vai. Depois de eliminado, continua na discussão e continua votando." },
  coxinha: { nome: "Tia da Coxinha", min: 4, publico: true, oque: "No começo de cada rodada dá uma coxinha para alguém. Pode vir com proteção, com ponto extra ou queimada (aí a pessoa perde o voto da rodada)." },
  espelho: { nome: "Bateu-Voltou", min: 3, oque: "Na primeira vez que for o mais votado, os votos voltam para quem votou. Só funciona uma vez." },
  pave:    { nome: "Tio do Pavê", min: 3, oque: "Faz piada ruim e quer mais é ser expulso: se for o primeiro a sair no voto, ganha 4 pontos." },
};

const COXINHAS = {
  protege: { titulo: "Coxinha com catupiry", texto: "Protege! {n} não pode ser eliminado no voto nesta rodada." },
  ponto:   { titulo: "Coxinha premiada", texto: "{n} ganha 1 ponto extra." },
  queima:  { titulo: "Coxinha queimada", texto: "{n} passou mal e não vota nesta rodada." },
};

/* ---------- acaso ---------- */
// Sorteio de verdade (gerador criptográfico do aparelho), sem viés.
function sortear(n) {
  const max = Math.floor(2 ** 32 / n) * n, buf = new Uint32Array(1);
  do crypto.getRandomValues(buf); while (buf[0] >= max);
  return buf[0] % n;
}
const escolher = lista => lista[sortear(lista.length)];
function embaralhar(lista) {
  const a = [...lista];
  for (let i = a.length - 1; i > 0; i--) { const j = sortear(i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- palavras ---------- */
const separar = linha => linha.split(",").map(p => p.trim()).filter(Boolean);
const GRUPOS = Object.entries(BANCO).flatMap(([cat, c]) =>
  c.texto.trim().split("\n").map(l => {
    const [, origem, nivel, resto] = l.match(/^(BR|MU|AM)([123]):(.*)$/) || [0, "AM", 1, l], palavras = separar(resto);
    return { cat, origem, nivel: +nivel, id: cat + ":" + palavras[0], palavras };
  }));
const ORIGENS = {
  BR: { nome: "Brasil", oque: "Coisas e pessoas daqui" },
  MU: { nome: "Mundo", oque: "Coisas e pessoas de fora" },
  AM: { nome: "Ambos", oque: "Dia a dia, daqui e de lá" },
};
const NIVEIS = { 1: { nome: "Fácil", oque: "Todo mundo conhece" }, 2: { nome: "Médio", oque: "Quase todos conhecem" }, 3: { nome: "Difícil", oque: "Para quem sabe muito" } };
const TODAS = Object.keys(ORIGENS), TODOS = [1, 2, 3];
// tira do grupo as palavras que a roda disse não conhecer; o grupo precisa ficar com 2 ou mais
const semBanidas = (g, banidas = []) => banidas.length ? { ...g, palavras: g.palavras.filter(p => !banidas.includes(p)) } : g;
const gruposDe = (cats, origens, niveis = TODOS, banidas = []) => GRUPOS
  .filter(g => cats.includes(g.cat) && origens.includes(g.origem) && niveis.includes(g.nivel))
  .map(g => semBanidas(g, banidas)).filter(g => g.palavras.length > 1);

/*
  Como o jogo evita repetição (a memória "mem" fica salva no celular):
  1. um grupo que já saiu só volta quando TODOS os outros da seleção tiverem saído;
  2. evita as 3 últimas categorias;
  3. quando o grupo volta, prefere as palavras que menos apareceram;
  4. sorteia qual das duas palavras fica com a casa.
*/
function sortearPalavras(cats, proprias, mem, origens = TODAS, niveis = TODOS) {
  const daFamilia = proprias.map(p => ({ cat: "proprias", id: "proprias:" + p.join("/"), palavras: p })).map(g => semBanidas(g, mem.banidas)).filter(g => g.palavras.length > 1);
  const todos = gruposDe(cats, origens, niveis, mem.banidas);
  const livre = g => !mem.grupos.includes(g.id);
  // palavras da família: 1 chance em 4 enquanto houver alguma inédita
  let base = daFamilia.filter(livre);
  if (!(base.length && (!todos.length || sortear(4) === 0))) {
    const fonte = todos.length ? todos : daFamilia;
    base = fonte.filter(livre);
    if (!base.length) {
      // deu a volta completa: libera tudo, menos o terço mais recente
      const ids = new Set(fonte.map(g => g.id));
      const meus = mem.grupos.filter(id => ids.has(id));
      const recentes = new Set(meus.slice(meus.length - Math.floor(meus.length / 3)));
      mem.grupos = mem.grupos.filter(id => !ids.has(id) || recentes.has(id));
      base = fonte.filter(livre);
    }
  }
  const variados = base.filter(g => !mem.cats.includes(g.cat));
  const g = escolher(variados.length ? variados : base);
  const vezes = p => mem.vezes[p] || 0;
  const par = embaralhar(g.palavras).sort((a, b) => vezes(a) - vezes(b)).slice(0, 2);
  par.forEach(p => mem.vezes[p] = vezes(p) + 1);
  mem.grupos.push(g.id);
  mem.cats = [...mem.cats, g.cat].slice(-3);
  const [casa, bicao] = embaralhar(par);
  return { casa, bicao, cat: g.cat };
}

/* ---------- montagem da partida ---------- */
const maxInfiltrados = n => Math.max(1, Math.floor((n - 1) / 2));
function sugestao(n) {
  const total = maxInfiltrados(n), para = n < 5 ? 0 : Math.max(1, Math.round(total / 3.5));
  return { bicao: total - para, para };
}
function sorteioDeQuantidades(n) {
  const total = 1 + sortear(maxInfiltrados(n)), para = sortear(total + 1);
  return { bicao: total - para, para };
}

function novaPartida(nomes, qtd, especiais, palavras, avatares = []) {
  const n = nomes.length;
  const papeis = embaralhar([
    ...Array(qtd.bicao).fill("bicao"), ...Array(qtd.para).fill("para"),
    ...Array(n - qtd.bicao - qtd.para).fill("casa")]);
  const P = {
    palavras, rodada: 1, primeiro: sortear(n), espelhoUsado: false, protegido: null, semVoto: null, rouco: null,
    bonus: Array(n).fill(0), saidas: [], fila: [], fim: null,
    // as cartas ficam viradas na mesa: o papel só é da pessoa depois que ela escolhe a carta
    cartas: papeis.map(papel => ({ papel, dono: null })), ordemCartas: embaralhar(nomes.keys()),
    js: nomes.map((nome, i) => ({ nome, av: avatares[i] ?? i, papel: null, esp: [], vivo: true })),
  };
  // distribui os especiais, evitando dar dois para a mesma pessoa enquanto der
  let monte = [];
  const tirar = fora => {
    let k = monte.findIndex(i => !fora.includes(i));
    if (k < 0) { monte = embaralhar(P.js.keys()); k = monte.findIndex(i => !fora.includes(i)); }
    return monte.splice(k, 1)[0];
  };
  for (const e of embaralhar(Object.keys(ESPECIAIS))) {
    const E = ESPECIAIS[e];
    if (!especiais[e] || n < E.min || E.porRodada) continue;
    const a = tirar([]); P.js[a].esp.push(e);
    if (E.dupla) { const b = tirar([a]); P.js[b].esp.push(e); P[e] = [a, b]; } else P[e] = a;
  }
  P.temRouco = !!especiais.rouco;
  if (P.temRouco) P.rouco = escolher(vivos(P));
  return P;
}
const vivos = P => P.js.map((_, i) => i).filter(i => P.js[i].vivo);
const par = (P, e, i) => P[e].find(x => x !== i);
// ordem de fala: a partir de quem começa, seguindo a roda
const ordemDeFala = P => P.js.map((_, k) => (P.primeiro + k) % P.js.length).filter(i => P.js[i].vivo);
// ordem de quem aponta na votação: a mesma da fala, incluindo o Já-Vou-Indo e pulando quem perdeu o voto
const ordemDeVoto = P => P.js.map((_, k) => (P.primeiro + k) % P.js.length).filter(i => votantes(P).includes(i));
const votantes = P => P.js.map((_, i) => i).filter(i => (P.js[i].vivo || i === P.javou) && i !== P.semVoto);

function pegarCarta(P, i, k) { if (P.cartas[k].dono !== null) return false; P.cartas[k].dono = i; P.js[i].papel = P.cartas[k].papel; return true; }

/* ---------- saída de um jogador ---------- */
function tirarDaFesta(P, i, motivo) {
  const j = P.js[i];
  if (!j.vivo) return;
  j.vivo = false;
  if (motivo === "voto" && !P.saidas.length && i === P.pave) P.bonus[i] += 4;
  if (P.cunhado && P.cunhado.includes(i) && !P.rixaFeita) {
    P.rixaFeita = true; P.bonus[i] -= 2; P.bonus[par(P, "cunhado", i)] += 2;
  }
  P.saidas.push({ i, motivo, rodada: P.rodada });
  P.fila.push(i);
  if (P.grude && P.grude.includes(i)) tirarDaFesta(P, par(P, "grude", i), "grude");
}

function vencedor(P) {
  const v = vivos(P).map(i => P.js[i].papel), casa = v.filter(p => p === "casa").length;
  if (v.length === casa) return "casa";
  return casa <= 1 ? "infiltrados" : null;
}
function encerrar(P, quem, chutador) {
  P.fim = { quem, chutador };
  P.ganhos = P.js.map((j, i) => {
    const venceu = quem === "casa" ? j.papel === "casa"
      : quem === "chute" ? i === chutador
      : j.vivo && j.papel !== "casa";
    return (venceu ? PAPEIS[j.papel].pontos : 0) + P.bonus[i];
  });
}
function novaRodada(P) {
  P.rodada++; P.protegido = P.semVoto = null;
  P.primeiro = escolher(vivos(P));
  if (P.temRouco) P.rouco = escolher(vivos(P));
}
function darCoxinha(P, i) {
  const efeito = escolher(Object.keys(COXINHAS));
  if (efeito === "protege") P.protegido = i;
  if (efeito === "ponto") P.bonus[i]++;
  if (efeito === "queima") P.semVoto = i;
  return efeito;
}

/* ---------- chute do Paraquedista ---------- */
const limpar = t => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/\(.*?\)/g, "").replace(/[^a-z0-9]/g, "");
function distancia(a, b) {
  let ant = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) {
    const at = [i];
    for (let j = 1; j <= b.length; j++) at[j] = Math.min(ant[j] + 1, at[j - 1] + 1, ant[j - 1] + (a[i - 1] !== b[j - 1]));
    ant = at;
  }
  return ant[b.length];
}
const PESSOAS = ["jogadores", "cantores", "famosos_br", "famosos_mundo", "historia_br", "historia_mundo", "politicos"];
const parecida = (a, b) => a === b || (b.length >= 5 && distancia(a, b) <= 1);
const emPalavras = t => t.replace(/\(.*?\)/g, "").split(/[\s-]+/).map(limpar).filter(Boolean);
/*
  Aceita sem acento e perdoa 1 letra errada em palavras com 5 letras ou mais.
  Nas pessoas, vale parte do nome ("Dandara" para "Dandara dos Palmares") ou o apelido
  entre parênteses, desde que não sirva também para a palavra do bicão.
*/
function acertou(chute, certa, outra, cat = "") {
  const c = limpar(chute), k = limpar(certa);
  if (!c) return false;
  if (c === k) return true;
  if (c === limpar(outra)) return false;
  if (parecida(c, k)) return true;
  if (!PESSOAS.includes(cat)) return false;
  const apelido = t => limpar((t.match(/\((.*?)\)/) || [])[1] || "");
  if (/\([A-ZÀ-Ú]/.test(certa) && c === apelido(certa) && c !== apelido(outra)) return true;
  const partes = emPalavras(chute), cabe = t => partes.every(p => emPalavras(t).some(q => parecida(p, q)));
  return c.length >= 3 && partes.some(p => p.length >= 3 && !["dos", "das", "del", "van", "von"].includes(p)) && cabe(certa) && !cabe(outra);
}
