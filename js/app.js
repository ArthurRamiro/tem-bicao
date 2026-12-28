/* TELAS. Cada função em TELAS devolve o HTML; cada função em ACOES responde a um toque (data-a). */
const app = document.getElementById("app"), caixa = document.getElementById("caixa");
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const CATS = Object.keys(BANCO);

/* ---------- estado salvo no celular ---------- */
const PADRAO = {
  versao: 2, tela: "inicio", nomes: ["", "", "", ""], avs: [0, 1, 2, 3], alvo: null, voltou: false, pontos: {}, qtd: null, surpresa: false, especiais: {}, cats: CATS, catsVistas: CATS, origens: ["BR", "MU", "AM"], niveis: [1, 2], som: true,
  proprias: [], mem: { grupos: [], cats: [], vezes: {} }, P: null, vez: 0, ultimo: null,
};
let S = structuredClone(PADRAO);
try { Object.assign(S, JSON.parse(localStorage.getItem("tem-bicao") || "{}")); } catch {}
if (S.P && !S.P.cartas) S.P = null; // partida começada na versão antiga
S.nomes.forEach((_, i) => S.avs[i] ??= i);
// categorias criadas depois entram ligadas; as que sumiram do banco saem
S.cats = CATS.filter(c => S.cats.includes(c) || !S.catsVistas.includes(c)); S.catsVistas = CATS;
if (!S.cats.length && !S.proprias.length) S.cats = [...CATS];
const salvar = () => { try { localStorage.setItem("tem-bicao", JSON.stringify(S)); } catch {} };

S.mem.banidas ??= [];
const temas = () => gruposDe(S.cats, S.origens, S.niveis, S.mem.banidas).length;
const podeSortear = () => temas() || S.proprias.some(p => p.every(w => !S.mem.banidas.includes(w)));
const nomesValidos = () => S.nomes.map(n => n.trim()).filter(Boolean);
const nome = i => esc(S.P.js[i].nome), cara = i => avatar(S.P.js[i].nome, S.P.js[i].av, S.P.js.map(j => j.nome));
const vezDe = () => S.P.ordemCartas[S.vez];
function qtdAtual() {
  const n = nomesValidos().length, q = S.qtd, max = maxInfiltrados(n);
  return q && q.n === n && q.bicao + q.para <= max && q.bicao + q.para > 0 ? q : { ...sugestao(n), n };
}

/* ---------- pedaços ---------- */
// "Marcos (goleiro)": o nome fica grande e a explicação, menor
const palavra = w => esc(w).replace(/\s*\((.*?)\)/, ' <span class="quem">$1</span>');
// verso das cartas: losango e círculo, nas cores do Brasil
const VERSO = `<svg class="verso" viewBox="0 0 100 130" preserveAspectRatio="none" aria-hidden="true"><path fill="#0b6b43" d="M0 0h100v130H0z"/><path fill="#0f7f50" d="M0 0h100L0 130z"/><path fill="none" stroke="#f6c945" stroke-opacity=".55" stroke-width=".8" d="M5 5h90v120H5z"/><path fill="#f6c945" d="M50 17l37 48-37 48L13 65z"/><path fill="#ffe08a" d="M50 17l37 48H13z"/></svg>`;
const ICONES = {
  BR: `<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="1" y="5" width="30" height="22" rx="4" fill="#12905a"/><path d="M16 7.500L28 16l-12 8.500L4 16z" fill="#f6c945"/><circle cx="16" cy="16" r="4.600" fill="#1b46a8"/></svg>`,
  MU: `<svg viewBox="0 0 32 32" fill="none" stroke="#7cc4ff" stroke-width="2" aria-hidden="true"><circle cx="16" cy="16" r="12.500" fill="#1b46a8"/><path d="M3.500 16h25M16 3.500q-11 12.500 0 25M16 3.500q11 12.500 0 25"/></svg>`,
  AM: `<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="11.500" cy="16" r="9.500" fill="#12905a"/><circle cx="20.500" cy="16" r="9.500" fill="#1b46a8"/><path d="M16 7.600a9.500 9.500 0 0 1 0 16.800 9.500 9.500 0 0 1 0-16.800z" fill="#f6c945"/></svg>`,
  x: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
  sobe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`,
};
const botao = (a, txt, cls = "", extra = "") => `<button class="botao ${cls}" data-a="${a}" ${extra}>${txt}</button>`;
const link = (a, txt) => `<button class="link" data-a="${a}">${txt}</button>`;
const topo = (a, txt, dir = "") => `<div class="topo">${link(a, txt)}${dir}</div>`;
const topoJogo = () => `<div class="topo"><span>Rodada ${S.P.rodada}</span>${link("menu", "Opções")}</div>`;
const aviso = (k, txt) => `<div class="papel aviso">${desenho(k)}<span>${txt}</span></div>`;
// quadro de participantes. "num" põe a ordem em cada um; sem ação ("a" vazio) é só para ler
const gente = (lista, a, fora = () => "", num = () => "", nota = () => "") => `<div class="gente ${lista.length > 8 ? "cheia" : lista.length > 6 ? "muita" : ""}">${lista.map(i => {
  const f = fora(i), n = num(i), t = f || nota(i), dentro = `${cara(i)}<b style="--l:${Math.max(4, ...S.P.js[i].nome.split(/\s+/).map(p => p.length))}">${nome(i)}</b>${t ? `<small>${t}</small>` : ""}${n ? `<i class="ord">${n}</i>` : ""}`;
  return a ? `<button data-a="${a}" data-i="${i}" ${f ? "disabled" : ""}>${dentro}</button>` : `<div class="um">${dentro}</div>`;
}).join("")}</div>`;
// escolher alguém: um toque marca, o botão do rodapé confirma
const marcar = (lista, fora, num, nota) => gente(lista, "marcar", fora, num, nota).replace(`data-i="${S.alvo}"`, `data-i="${S.alvo}" aria-pressed="true"`);
const confirmar = (a, verbo) => S.alvo === null ? botao(a, "Toque em alguém", "", "disabled") : botao(a, `${verbo} ${nome(S.alvo)}`);
const prato = (dentro, dica = "Segure para espiar") => `<div class="prato"><div class="segredo">${dentro}</div><button class="capinha" data-capa>${VERSO}<span>${dica}</span></button></div>`;

function segredo(i) {
  const P = S.P, j = P.js[i], w = P.palavras[j.papel];
  const extras = j.esp.map(e => {
    const quem = ESPECIAIS[e].dupla ? nome(par(P, e, i)) : "";
    const t = e === "grude" ? `Você e <b>${quem}</b> são o Casal Grude: se um sair, o outro sai junto.`
      : e === "cunhado" ? `Você e <b>${quem}</b> são os Cunhados: quem sair primeiro perde 2 pontos para o outro.`
      : `<b>${ESPECIAIS[e].nome}.</b> ${ESPECIAIS[e].oque}`;
    return `<div class="extra">${desenho(e)}<span>${t}</span></div>`;
  }).join("");
  return (w ? `<p>Sua palavra é</p><div class="palavra ${w.replace(/\(.*/, "").length > 16 ? "longa" : ""}">${palavra(w)}</div>`
    : `${extras ? "" : desenho("para")}<div class="palavra longa">Você caiu de paraquedas!</div><p>Você não tem palavra. Preste atenção e finja que sabe.</p>`) + extras;
}

/* ---------- telas ---------- */
const TELAS = {
  inicio: () => `<div class="abertura">
      ${leque()}
      <h1 class="marca">Tem Bicão!</h1>
      <p>Todos têm a mesma palavra.<br>Alguém está fingindo.</p>
      <div class="entrada">${S.P ? botao("continuar", "Continuar a partida") + botao("jogadores", "Nova partida", "dois") : botao("jogadores", "Jogar")}
        <div class="atalhos">${link("regras", "Como se joga")}${podeInstalar() ? link("instalar", "Instalar no celular") : ""}</div></div></div>`,

  jogadores: () => {
    const n = nomesValidos().length;
    return topo("inicio", "Voltar", Object.keys(S.pontos).length ? link("zerar", "Zerar placar") : "") +
      `<div><h1>Quem está na roda?</h1><p>De 3 a 20 pessoas, na ordem em que estão sentadas. Toque no círculo para trocar a cor.</p></div>
      <ol class="lista">${S.nomes.map((x, i) => `<li><button class="rosto" data-a="trocarCor" data-i="${i}" aria-label="Trocar a cor do jogador ${i + 1}">${avatar(x, S.avs[i], S.nomes)}</button><input id="nome${i}" data-nome="${i}" value="${esc(x)}" placeholder="Nome" maxlength="16" autocomplete="off" autocapitalize="words" enterkeyhint="next" aria-label="Nome do jogador ${i + 1}">
        <button class="icone" data-a="subir" data-i="${i}" ${i ? "" : "disabled"} aria-label="Subir na ordem">${ICONES.sobe}</button><button class="icone" data-a="tirarNome" data-i="${i}" aria-label="Remover">${ICONES.x}</button></li>`).join("")}</ol>
      ${S.nomes.length < 20 ? `<button class="mais" data-a="maisNome">Adicionar pessoa</button>` : ""}
      <div class="pe"><p class="centro" id="recado" role="status"></p>${botao("montar", "Continuar", "", n < 3 ? "disabled" : "")}</div>`;
  },

  montar: () => {
    const n = nomesValidos().length, q = qtdAtual(), max = maxInfiltrados(n), cheio = q.bicao + q.para >= max;
    const passo = p => `<div class="linha">${desenho(p)}<span><b>${PAPEIS[p].plural}</b><small>${p === "bicao" ? "Recebem uma palavra parecida" : "Não recebem palavra"}</small></span>
      <span class="passo"><button data-a="menos" data-p="${p}" ${!q[p] || q.bicao + q.para <= 1 ? "disabled" : ""} aria-label="Menos ${PAPEIS[p].plural}">−</button><b>${q[p]}</b><button data-a="mais" data-p="${p}" ${cheio ? "disabled" : ""} aria-label="Mais ${PAPEIS[p].plural}">+</button></span></div>`;
    const ligados = Object.keys(ESPECIAIS).filter(e => S.especiais[e] && n >= ESPECIAIS[e].min).length;
    const conta = c => gruposDe([c], S.origens, S.niveis, S.mem.banidas).length;
    return topo("jogadores", "Voltar") + `<h1>Monte a festa</h1>
      <section class="papel pilha"><div class="linha"><h2>Palavras</h2><span class="total">${temas().toLocaleString("pt-BR")} temas</span></div>
        <div class="origens" role="group" aria-label="De onde são as palavras">${Object.entries(ORIGENS).map(([k, o]) => `<button data-a="origem" data-k="${k}" aria-pressed="${S.origens.includes(k)}">${ICONES[k]}<b>${o.nome}</b><small>${o.oque}</small></button>`).join("")}</div>
        <h3>Nível</h3><div class="origens" role="group" aria-label="Nível de dificuldade">${Object.entries(NIVEIS).map(([k, o]) => `<button data-a="nivel" data-k="${k}" aria-pressed="${S.niveis.includes(+k)}"><span class="pontos">${"<i></i>".repeat(k)}</span><b>${o.nome}</b><small>${o.oque}</small></button>`).join("")}</div>
        <details data-d="cats" ${abertos.cats ? "open" : ""}><summary><h3>Categorias (${S.cats.filter(conta).length} de ${CATS.filter(conta).length})</h3></summary>
          <div class="linha" style="justify-content:flex-start;gap:20px">${link("catsTodas", "Marcar todas")}${link("catsNenhuma", "Desmarcar todas")}</div>
          <div class="fichas">${CATS.filter(conta).map(c => `<button class="ficha" data-a="cat" data-k="${c}" aria-pressed="${S.cats.includes(c)}">${BANCO[c].nome} <small>${conta(c)}</small></button>`).join("")}</div></details></section>
      <section class="papel pilha"><h2>Quem é quem</h2>${S.surpresa ? "" : `<div class="linha">${desenho("casa")}<span><b>Da Casa</b><small>Têm a mesma palavra</small></span><span class="passo"><b style="width:44px;margin-right:48px">${n - q.bicao - q.para}</b></span></div>${passo("bicao")}${passo("para")}`}
        <label class="opcao"><span>Quantidade surpresa<small>O jogo sorteia quantos são e ninguém fica sabendo.</small></span><input type="checkbox" data-m="surpresa" ${S.surpresa ? "checked" : ""}></label></section>
      <details class="papel" data-d="esp" ${abertos.esp ? "open" : ""}><summary><h2>Convidados especiais${ligados ? ` (${ligados})` : ""}</h2></summary>
        ${Object.entries(ESPECIAIS).map(([k, e]) => `<label class="opcao ${n < e.min ? "nao" : ""}">${desenho(k)}<span>${e.nome}<small>${n < e.min ? `Só a partir de ${e.min} pessoas.` : e.oque}</small></span><input type="checkbox" data-m="esp" data-k="${k}" ${S.especiais[k] && n >= e.min ? "checked" : ""} ${n < e.min ? "disabled" : ""}></label>`).join("")}</details>
      <details class="papel" data-d="prop" ${abertos.prop ? "open" : ""}><summary><h2>Palavras da família${S.proprias.length ? ` (${S.proprias.length})` : ""}</h2></summary>
        <div class="pilha"><p>Crie duplas com as histórias de vocês. Exemplo: “Bolo da vó” e “Bolo da tia”. Elas aparecem com mais frequência que as outras.</p>
        <form class="campo" data-f="propria"><input id="p1" maxlength="28" placeholder="Palavra" aria-label="Primeira palavra" autocomplete="off"><input id="p2" maxlength="28" placeholder="Parecida" aria-label="Palavra parecida" autocomplete="off"><button class="botao">Guardar dupla</button></form>
        ${S.proprias.length ? `<ul class="lista">${S.proprias.map((p, i) => `<li><span style="flex:1">${esc(p.join(" e "))}</span><button class="icone" data-a="tirarPropria" data-i="${i}" aria-label="Apagar">${ICONES.x}</button></li>`).join("")}</ul>` : ""}</div></details>
      ${S.mem.banidas.length ? `<details class="papel" data-d="ban" ${abertos.ban ? "open" : ""}><summary><h2>Palavras que ninguém conhece (${S.mem.banidas.length})</h2></summary>
        <div class="pilha"><p>Não saem mais no sorteio. Toque no X para trazer de volta.</p><ul class="lista">${S.mem.banidas.map((p, i) => `<li><span style="flex:1">${esc(p)}</span><button class="icone" data-a="perdoar" data-i="${i}" aria-label="Trazer de volta ${esc(p)}">${ICONES.x}</button></li>`).join("")}</ul></div></details>` : ""}
      <section class="papel"><label class="opcao" style="padding:0"><span>Som e suspense<small>Efeitos nas cartas, na eliminação e no fim da partida.</small></span><input type="checkbox" data-m="som" ${S.som ? "checked" : ""}></label>
        <div class="provar">${[["carta", "Carta"], ["suspense", "Suspense"], ["bicao", "Bicão"], ["para", "Paraquedista"], ["acertou", "Acertou"], ["errou", "Errou"], ["casa", "Da Casa"], ["tetra", "Casa venceu"], ["vilao", "Penetras venceram"], ["vixe", "Empate"], ["barraco", "Barraqueiro"], ["pave", "Tio do Pavê"]].map(([k, t]) => `<button class="ficha" data-a="ouvir" data-k="${k}">▶\uFE0E ${t}</button>`).join("")}</div></section>
      <div class="pe">${podeSortear() ? "" : `<p class="centro">Marque pelo menos uma origem, um nível e uma categoria.</p>`}${botao("comecar", "Sortear palavras", "", podeSortear() ? "" : "disabled")}</div>`;
  },

  cartas: () => {
    const P = S.P, i = vezDe(), n = P.js.length;
    return `<div class="topo"><span>Carta ${S.vez + 1} de ${n}</span>${link("menu", "Opções")}</div>
      <div class="vez">${cara(i)}<div><p>Passe o celular para</p><h1>${nome(i)}</h1></div></div>
      <p class="centro">Escolha uma carta da mesa</p>
      <div class="cartas" style="--col:${n <= 4 ? 2 : n <= 9 ? 3 : n <= 16 ? 4 : 5}">${P.cartas.map((c, k) => c.dono === null
        ? `<button class="carta" data-a="pegar" data-k="${k}" aria-label="Carta ${k + 1}">${VERSO}<span>?</span></button>`
        : `<div class="carta saiu">${cara(c.dono)}${n > 9 ? "" : `<small>${nome(c.dono)}</small>`}</div>`).join("")}</div>`;
  },

  espiar: () => {
    const i = vezDe();
    return `<div class="topo"><span>Carta ${S.vez + 1} de ${S.P.js.length}</span>${link("menu", "Opções")}</div>
      <div class="vez">${cara(i)}<div><p>Só pode olhar</p><h1>${nome(i)}</h1></div></div>${prato(segredo(i), "Segure para espiar")}
      <div class="centro"><button class="link" id="naosei" data-a="naoSei" ${S.pedido === undefined ? "disabled" : ""}>${S.pedido ? "Pedido anotado. Toque para desfazer" : "Não conheço essa palavra"}</button></div>
      <div class="pe">${botao("proximo", S.vez + 1 < S.P.js.length ? "Já vi, passar adiante" : "Já vi, começar", "", `${S.pedido === undefined ? "disabled" : ""} id=visto`)}</div>`;
  },

  trocar: () => `<div class="revela">${desenho("javou")}<h1>Vamos trocar as palavras</h1><p>Alguém não conhece a palavra que recebeu. Ninguém precisa dizer quem foi!</p><p>Ela não sai mais no jogo. As cartas voltam para a mesa e todos escolhem de novo.</p></div>
      <div class="pe">${botao("comecar", "Sortear de novo")}</div>`,

  suspense: () => `<button class="palco" data-a="revelar" aria-label="Pular o suspense"><span class="alvo">${cara(S.saindo)}</span><span class="nomao">${nome(S.saindo)} era</span><span class="tres"><i></i><i></i><i></i></span><small>Toque para pular</small></button>`,

  coxinha: () => topoJogo() + `<div class="revela">${desenho("coxinha")}<h1>${nome(S.P.coxinha)} é a Tia da Coxinha</h1><p>Escolha quem ganha a coxinha desta rodada. Ninguém sabe o recheio!</p></div>
      ${gente(vivos(S.P).filter(i => i !== S.P.coxinha), "darCoxinha")}`,

  coxinhaDada: () => { const c = COXINHAS[S.recheio.efeito]; return topoJogo() + `<div class="revela">${desenho("coxinha")}<h1>${c.titulo}</h1><p>${c.texto.replace("{n}", `<b>${nome(S.recheio.i)}</b>`)}</p></div><div class="pe">${botao("falar", "Continuar")}</div>`; },

  falar: () => {
    const P = S.P, ordem = ordemDeFala(P), vo = P.vo !== undefined && P.rodada === 1;
    return topoJogo() + `<div class="centro"><h1>${nome(P.primeiro)} começa</h1><p>Sigam os números. Cada um descreve sua palavra com uma palavra ou frase curta.</p></div>
      ${gente(ordem, "", undefined, i => ordem.indexOf(i) + 1, i => i === P.rouco ? "só mímica" : "")}
      ${P.rouco !== null || vo ? `<div class="papel avisos">${P.rouco !== null ? `<div>${desenho("rouco")}<span><b>${nome(P.rouco)}</b> perdeu a voz no karaokê: só mímica nesta rodada.</span></div>` : ""}${vo ? `<div>${desenho("vo")}<span><b>${nome(P.vo)}</b> é a Vó: decide se a votação empatar.</span></div>` : ""}</div>` : ""}
      <p class="centro">Depois, discutam: quem está estranho?</p>
      <div class="pe">${botao("votar", "Ir para a votação")}</div>`;
  },

  votar: () => {
    const P = S.P, ordem = ordemDeVoto(P), fala = P.js.map((_, k) => (P.primeiro + k) % P.js.length);
    // todos na ordem de votação; quem já saiu só aparece se ainda vota (Já-Vou-Indo)
    const lista = fala.filter(i => P.js[i].vivo || ordem.includes(i));
    return topoJogo() + `<div class="centro"><h1>Quem vai sair?</h1><p>${S.voltou ? `Quem apontou para ${nome(P.espelho)} recebe um voto. Quem ficou com mais?` : "Sigam os números: cada um aponta para alguém. Depois, toquem no mais votado."}</p></div>
      ${marcar(lista, i => !P.js[i].vivo ? "já saiu, só vota" : i === P.protegido ? "protegido" : S.voltou && i === P.espelho ? "devolveu" : "", i => ordem.indexOf(i) + 1 || "", i => i === P.semVoto ? "não vota" : "")}
      <div class="pe">${confirmar("eliminar", "Eliminar")}<div class="topo">${link("falar", "Voltar para a fala")}${link("empate", "Deu empate")}</div></div>`;
  },

  empate: () => { const vo = S.P.vo; return topoJogo() + (vo !== undefined
    ? `<div class="revela">${desenho("vo")}<h1>A Vó decide</h1><p><b>${nome(vo)}</b>, escolha entre os empatados quem vai embora.</p></div>${marcar(vivos(S.P), i => i === S.P.protegido ? "protegido" : "")}<div class="pe">${confirmar("voDecide", "Eliminar")}${link("votar", "Voltar para a votação")}</div>`
    : `<div class="revela">${desenho("casa")}<h1>Empatou!</h1><p>Os empatados se defendem e todos votam de novo, só entre eles. Se empatar outra vez, ninguém sai.</p></div>
      <div class="pe">${botao("votar", "Votar de novo")}${botao("ninguemSai", "Empatou outra vez, ninguém sai", "dois")}</div>`); },


  voltou: () => topoJogo() + `<div class="revela">${desenho("espelho")}<h1>Bateu, voltou!</h1><p><b>${nome(S.P.espelho)}</b> devolve os votos: cada voto que recebeu passa a valer contra quem votou. Isso só acontece uma vez.</p></div><div class="pe">${botao("recontar", "Recontar os votos")}</div>`,

  saida: () => {
    const P = S.P, i = S.saindo, j = P.js[i], m = P.saidas.find(s => s.i === i).motivo, outro = P.fila.length;
    const por = m === "grude" ? `${nome(par(P, "grude", i))} saiu, e o Casal Grude não se separa.` : m === "barraco" ? `${nome(P.barraco)} armou um barraco e levou junto.` : "Saiu no voto.";
    const extras = [
      i === P.pave && P.bonus[i] >= 4 && P.saidas[0].i === i && m === "voto" ? aviso("pave", "Era o Tio do Pavê! Foi o primeiro a sair e ganhou 4 pontos.") : "",
      P.cunhado?.includes(i) && P.saidas.find(s => P.cunhado.includes(s.i)).i === i ? aviso("cunhado", `Rixa resolvida: perdeu 2 pontos para <b>${nome(par(P, "cunhado", i))}</b>.`) : "",
      i === P.javou ? aviso("javou", "É o Já-Vou-Indo: continua na discussão e votando até o fim.") : "",
    ].join("");
    const cabeca = `<h1>${nome(i)} era ${j.papel === "casa" ? "da casa" : j.papel === "bicao" ? "bicão!" : "paraquedista!"}</h1><p>${por}</p>`;
    if (j.papel === "para" && !S.chutou) return topoJogo() + `<div class="revela"><div class="dupla">${desenho("para")}${cara(i)}</div>${cabeca}<p><b>Última chance:</b> qual é a palavra da casa? Se acertar, vence na hora.</p>
      <form data-f="chute"><input id="chute" placeholder="Digite o palpite" aria-label="Palpite" autocomplete="off" maxlength="40" enterkeyhint="done"><button class="botao">Dar o palpite</button></form>${link("semChute", "Não faço ideia")}</div>`;
    return topoJogo() + `<div class="revela"><div class="dupla">${desenho(j.papel)}${cara(i)}</div>${cabeca}${S.chutou ? `<p><b>Palpite errado.</b> A palavra continua em segredo.</p>` : ""}</div>${extras}<div class="pe">${botao("depois", outro ? "Tem mais gente saindo" : "Continuar")}</div>`;
  },

  barraco: () => topoJogo() + `<div class="revela">${desenho("barraco")}<h1>${nome(S.P.barraco)} armou um barraco!</h1><p>Não vai sair por baixo. Escolha quem você leva junto.</p></div>${marcar(vivos(S.P))}<div class="pe">${confirmar("levar", "Levar")}</div>`,

  fim: () => {
    const P = S.P, f = P.fim, linhas = P.js.map((j, i) => i).sort((a, b) => S.pontos[P.js[b].nome] - S.pontos[P.js[a].nome]);
    const heroi = f.quem === "casa" ? "casa" : f.quem === "chute" ? "para" : vivos(P).some(i => P.js[i].papel === "bicao") ? "bicao" : "para";
    const titulo = f.quem === "casa" ? "A casa venceu!" : f.quem === "chute" ? `${nome(f.chutador)} acertou a palavra!` : "Os penetras venceram!";
    return confete() + `<div class="topo"><span>Fim da festa</span>${link("inicio", "Início")}</div><div class="revela" style="margin:0">${desenho(heroi)}<h1>${titulo}</h1></div>
      <div class="duas"><div class="papel">Palavra da casa<b>${palavra(P.palavras.casa)}</b></div><div class="papel">Palavra do bicão<b>${palavra(P.palavras.bicao)}</b></div></div>
      <div class="papel"><h2>Placar</h2><table class="placar">${linhas.map(i => { const j = P.js[i], g = P.ganhos[i]; return `<tr><td><div class="dupla mini">${cara(i)}${desenho(j.papel)}</div></td><td><b>${esc(j.nome)}</b><small>${[PAPEIS[j.papel].nome, ...j.esp.map(e => ESPECIAIS[e].nome)].join(", ")}</small></td><td class="n">${S.pontos[j.nome]}<small>${g > 0 ? "+" + g : g < 0 ? "−" + -g : "+0"}</small></td></tr>`; }).join("")}</table></div>
      <div class="pe">${botao("comecar", "Jogar de novo")}${botao("montar", "Mudar a festa", "dois")}</div>`;
  },

  regras: () => topo("sairRegras", "Voltar") + `<h1>Como se joga</h1>
      <p>Um celular só, passando de mão em mão. Em ordem sorteada, cada um escolhe uma carta da mesa e vê sua palavra em segredo.</p>
      <section class="papel pilha">${Object.entries(PAPEIS).map(([k, p]) => `<div class="linha">${desenho(k)}<span><b>${p.nome}</b><small>${p.oque} Vale ${p.pontos} pontos.</small></span></div>`).join("")}</section>
      <section class="papel pilha"><h2>Cada rodada</h2><ol class="passos"><li>Na ordem, cada um descreve sua palavra com uma palavra ou frase curta.</li><li>Todos discutem quem está estranho.</li><li>Na mesma ordem, cada um aponta para quem quer eliminar. Contem os votos, toquem no mais votado e em Eliminar. Quem saiu não vota mais.</li></ol>
        <p>Se o eliminado for paraquedista, ele tem uma chance de adivinhar a palavra da casa. Se acertar, vence na hora.</p></section>
      <section class="papel pilha"><h2>Quando acaba</h2><p>A casa vence quando não sobra nenhum bicão nem paraquedista. Eles vencem quando só resta uma pessoa da casa.</p></section>
      <section class="papel pilha"><h2>Convidados especiais</h2><p>São opcionais e somam com o papel de cada um. Comecem sem eles e vão ligando aos poucos.</p>${Object.entries(ESPECIAIS).map(([k, e]) => `<div class="linha">${desenho(k)}<span><b>${e.nome}</b><small>${e.oque}${e.min > 3 ? ` A partir de ${e.min} pessoas.` : ""}</small></span></div>`).join("")}</section>
      <section class="papel pilha"><h2>O banco de palavras</h2><p>São ${GRUPOS.length.toLocaleString("pt-BR")} temas em ${CATS.length} categorias, em partes iguais: Brasil, Mundo e Ambos (coisas do dia a dia, daqui e de lá). Cada tema é fácil, médio ou difícil. Um tema que já saiu só volta depois que todos os outros saírem. Você já viu ${GRUPOS.filter(g => S.mem.grupos.includes(g.id)).length}.</p></section>`,
};

const confete = () => `<div class="confete" aria-hidden="true">${[...Array(36)].map((_, k) => `<i style="left:${(k * 37) % 100}%;background:${["#ffc814", "#fff", "#e23d80", "#4aa8e8", "#25a565"][k % 5]};animation-delay:${(k * 13 % 20) / 10}s;animation-duration:${2.4 + (k * 7 % 12) / 10}s"></i>`).join("")}</div>`;

/* ---------- navegação ---------- */
// cada momento do jogo tem uma cor de fundo
const TEMAS = { falar: "dia", coxinha: "dia", coxinhaDada: "dia", cartas: "mesa", espiar: "mesa", votar: "voto", empate: "voto", voltou: "voto", trocar: "mesa", barraco: "voto" };
const CORES = { noite: "#0c4632", dia: "#0c4632", mesa: "#123a86", voto: "#8a2417", casa: "#0f6a45", bicao: "#8a2417", para: "#1b4da6" };
function tema() {
  if (S.tela === "saida") return S.P.js[S.saindo].papel;
  if (S.tela === "fim") return S.P.fim.quem === "casa" ? "casa" : S.P.fim.quem === "chute" ? "para" : "bicao";
  return TEMAS[S.tela] || "noite";
}
const abertos = {};
let antesDasRegras = "inicio";
function ir(tela, rolar = true) { if (tela !== S.tela) { S.alvo = null; if (tela !== "saida") { delete document.body.dataset.cena; if (!["suspense", "fim", "barraco"].includes(tela)) Som.parar(); } } S.tela = tela; salvar(); desenhar(rolar); }
function desenhar(rolar = true) {
  if (!TELAS[S.tela] || (!S.P && !["inicio", "jogadores", "montar", "regras"].includes(S.tela))) S.tela = "inicio";
  app.innerHTML = TELAS[S.tela]();
  const t = tema();
  document.body.dataset.tema = t; document.body.dataset.tela = S.tela;
  document.querySelector('meta[name="theme-color"]').content = CORES[t];
  if (rolar) scrollTo(0, 0);
}
function perguntar(titulo, texto, opcoes) {
  caixa.innerHTML = `<div class="pilha"><h2>${titulo}</h2>${texto ? `<p>${texto}</p>` : ""}${opcoes.map(([t], k) => `<button class="botao ${k ? "dois" : ""}" data-k="${k}">${t}</button>`).join("")}${link("", "Cancelar")}</div>`;
  caixa.onclick = e => { const b = e.target.closest("button"); if (!b) return; caixa.close(); if (b.dataset.k) opcoes[b.dataset.k][1](); };
  if (!caixa.open) caixa.showModal();
}
function comecarRodada() { ir(S.P.coxinha !== undefined && S.P.js[S.P.coxinha].vivo ? "coxinha" : "falar"); }
function sair(i, motivo) { tirarDaFesta(S.P, i, motivo); seguirSaidas(); }
// escurece, o coração acelera e só depois aparece quem era
let relogio;
function suspender() {
  ir("suspense"); Som.tocar("suspense");
  vibrar(BATIDAS.flatMap((b, i) => [50 + i * 12, Math.round(((BATIDAS[i + 1] ?? SUSPENSE) - b) * 1000) - 50 - i * 12]));
  clearTimeout(relogio); relogio = setTimeout(revelar, SUSPENSE * 1000);
}
function revelar() {
  clearTimeout(relogio); if (S.tela !== "suspense") return;
  const P = S.P, papel = P.js[S.saindo].papel, pave = S.saindo === P.pave && P.saidas[0].i === S.saindo && P.saidas[0].motivo === "voto";
  Som.tocar(pave ? [papel, "pave"] : papel); vibrar({ bicao: [250, 60, 90, 60, 90, 60, 90], para: [0, 780, 160], casa: [120] }[papel]);
  document.body.dataset.cena = papel; ir("saida");
}
// mostra um eliminado por vez; depois resolve o barraco, a vitória ou a nova rodada
function seguirSaidas() {
  const P = S.P;
  if (P.fila.length) { S.saindo = P.fila.shift(); S.chutou = false; return S.som ? suspender() : ir("saida"); }
  if (P.barraco !== undefined && !P.js[P.barraco].vivo && !P.barracoFeito && vivos(P).length) { P.barracoFeito = true; if (S.som) Som.tocar("barraco"); return ir("barraco"); }
  const v = vencedor(P);
  v ? terminar(v) : (novaRodada(P), comecarRodada());
}
function terminar(quem, chutador) {
  encerrar(S.P, quem, chutador);
  S.P.js.forEach((j, i) => S.pontos[j.nome] = (S.pontos[j.nome] || 0) + S.P.ganhos[i]);
  if (S.som) Som.tocar({ casa: "tetra", infiltrados: "vilao", chute: "acertou" }[quem]);
  ir("fim");
}

// próxima cor que ninguém está usando
function corLivre(de = S.avs.length) { for (let k = 0; k < PALETA.length; k++) { const a = (de + k) % PALETA.length; if (!S.avs.includes(a)) return a; } return de % PALETA.length; }

const ACOES = {
  inicio() { if (S.P?.fim) S.P = null; else if (S.P && TELAS[S.tela] && !["jogadores", "montar"].includes(S.tela)) S.parou = S.tela; ir("inicio"); },
  continuar() { ir(TELAS[S.parou] ? S.parou : "falar"); },
  jogadores() { ir("jogadores"); recado(); },
  maisNome() { S.nomes.push(""); S.avs.push(corLivre()); ir("jogadores", false); recado(); document.getElementById("nome" + (S.nomes.length - 1)).focus(); },
  tirarNome(b) { S.nomes.splice(+b.dataset.i, 1); S.avs.splice(+b.dataset.i, 1); if (!S.nomes.length) { S.nomes = [""]; S.avs = [0]; } ir("jogadores", false); recado(); },
  subir(b) { const i = +b.dataset.i;for (const l of [S.nomes, S.avs]) [l[i - 1], l[i]] = [l[i], l[i - 1]]; ir("jogadores", false); recado(); },
  trocarCor(b) { const i = +b.dataset.i; S.avs[i] = corLivre(S.avs[i] + 1); ir("jogadores", false); recado(); },
  zerar() { perguntar("Zerar o placar?", "Os pontos de todo mundo voltam para zero.", [["Zerar placar", () => { S.pontos = {}; ir("jogadores"); recado(); }]]); },
  montar() { S.avs = S.avs.filter((_, i) => S.nomes[i]?.trim()); S.nomes = nomesValidos(); ir("montar"); },
  mais(b) { const q = { ...qtdAtual() }; q[b.dataset.p]++; S.qtd = q; ir("montar", false); },
  menos(b) { const q = { ...qtdAtual() }; q[b.dataset.p]--; S.qtd = q; ir("montar", false); },
  cat(b) { const k = b.dataset.k; S.cats = S.cats.includes(k) ? S.cats.filter(c => c !== k) : [...S.cats, k]; ir("montar", false); },
  revelar,
  ouvir(b) { Som.tocar(b.dataset.k); },
  nivel(b) { const k = +b.dataset.k; S.niveis = S.niveis.includes(k) ? S.niveis.filter(n => n !== k) : [...S.niveis, k]; ir("montar", false); },
  perdoar(b) { S.mem.banidas.splice(+b.dataset.i, 1); ir("montar", false); },
  origem(b) { const k = b.dataset.k; S.origens = S.origens.includes(k) ? S.origens.filter(o => o !== k) : [...S.origens, k]; ir("montar", false); },
  catsTodas() { S.cats = [...CATS]; ir("montar", false); },
  catsNenhuma() { S.cats = []; ir("montar", false); },
  tirarPropria(b) { S.proprias.splice(+b.dataset.i, 1); ir("montar", false); },
  comecar() {
    const nomes = nomesValidos(); if (nomes.length < 3) return ACOES.jogadores();
    if (!podeSortear()) return ir("montar");
    const q = S.surpresa ? sorteioDeQuantidades(nomes.length) : qtdAtual();
    S.P = novaPartida(nomes, q, S.especiais, sortearPalavras(S.cats, S.proprias, S.mem, S.origens, S.niveis), S.avs);
    S.vez = 0; S.voltou = false; ir("cartas");
  },
  pegar(b) { if (pegarCarta(S.P, vezDe(), +b.dataset.k)) { delete S.pedido; ir("espiar"); if (S.som) Som.tocar("carta"); } },
  // anota em silêncio: a troca só acontece depois que todos viram, para ninguém saber quem pediu
  naoSei() { S.pedido = !S.pedido; ir("espiar", false); document.querySelector(".prato").style.animation = "none"; },
  proximo() {
    const w = S.P.palavras[S.P.js[vezDe()].papel];
    if (S.pedido && w) (S.P.desconhecidas ??= []).push(w); // Paraquedista não tem palavra: o pedido dele não vale
    delete S.pedido;
    if (S.vez + 1 === S.P.js.length && S.P.desconhecidas) { S.mem.banidas = [...new Set([...S.mem.banidas, ...S.P.desconhecidas])]; return ir("trocar"); } if (S.vez + 1 < S.P.js.length) { S.vez++; ir("cartas"); } else comecarRodada(); },
  darCoxinha(b) { const i = +b.dataset.i; S.recheio = { i, efeito: darCoxinha(S.P, i) }; ir("coxinhaDada"); },
  falar() { S.voltou = false; ir("falar"); },
  votar() { ir("votar"); },
  marcar(b) { S.alvo = +b.dataset.i; ir(S.tela, false); },
  eliminar() {
    const i = S.alvo, P = S.P; if (i === null) return;
    if (i === P.espelho && !P.espelhoUsado) { P.espelhoUsado = true; return ir("voltou"); }
    S.voltou = false; sair(i, "voto");
  },
  recontar() { S.voltou = true; ir("votar"); },
  empate() { ir("empate"); if (S.som) Som.tocar("vixe"); },
  voDecide() { S.voltou = false; sair(S.alvo, "voto"); },
  ninguemSai() { S.voltou = false; novaRodada(S.P); comecarRodada(); },
  semChute() { if (S.som) Som.tocar("errou"); delete document.body.dataset.cena; S.chutou = true; ir("saida"); },
  depois() { seguirSaidas(); },
  levar() { sair(S.alvo, "barraco"); },
  regras() { antesDasRegras = S.tela; ir("regras"); },
  sairRegras() { ir(antesDasRegras); },
  menu() {
    perguntar("Opções", "", [
      ...(["cartas", "espiar"].includes(S.tela) ? [] : [["Rever minha palavra", rever]]),
      ["Ler as regras", ACOES.regras],
      ["Encerrar a partida", () => { S.P = null; ir("inicio"); }],
    ]);
  },
  instalar() {
    if (convite) { convite.prompt(); convite = null; return; }
    const iphone = /iphone|ipad/i.test(navigator.userAgent);
    perguntar("Instalar no celular", iphone ? "No Safari, toque em Compartilhar (o quadrado com a seta para cima) e escolha “Adicionar à Tela de Início”." : "No Chrome, toque nos três pontinhos do canto e escolha “Adicionar à tela inicial” ou “Instalar app”.", []);
  },
};
function rever() {
  const ver = i => {
    caixa.innerHTML = `<div class="pilha"><h2>${nome(i)}</h2>${prato(segredo(i), "Segure para espiar")}<button class="botao">Fechar</button></div>`;
    caixa.onclick = e => { if (e.target.closest(".botao")) caixa.close(); };
    if (!caixa.open) caixa.showModal();
  };
  caixa.innerHTML = `<div class="pilha"><h2>Quem esqueceu a palavra?</h2>${gente(vivos(S.P), "x")}${link("", "Cancelar")}</div>`;
  caixa.onclick = e => { const b = e.target.closest("button"); if (b) b.dataset.i ? ver(+b.dataset.i) : caixa.close(); };
  caixa.showModal();
}
function recado() {
  const v = nomesValidos(), rep = v.find((n, i) => v.findIndex(m => m.toLowerCase() === n.toLowerCase()) !== i);
  const r = document.getElementById("recado"), b = document.querySelector('[data-a="montar"]');
  if (!r) return;
  r.textContent = rep ? `Tem dois nomes iguais: ${rep}. Mude um deles.` : v.length < 3 ? `Faltam ${3 - v.length} nome${v.length === 2 ? "" : "s"} para começar.`.replace("Faltam 1", "Falta 1") : `${v.length} pessoas na roda`;
  b.disabled = !!rep || v.length < 3;
}

/* ---------- toques ---------- */
app.addEventListener("click", e => { const b = e.target.closest("[data-a]"); if (b && !b.disabled) ACOES[b.dataset.a]?.(b); });
app.addEventListener("input", e => { const i = e.target.dataset.nome; if (i !== undefined) { S.nomes[i] = e.target.value; salvar(); recado(); document.querySelectorAll(".rosto").forEach((b, k) => b.innerHTML = avatar(S.nomes[k], S.avs[k], S.nomes)); } });
app.addEventListener("keydown", e => {
  const i = e.target.dataset?.nome;
  if (i !== undefined && e.key === "Enter") { const p = document.getElementById("nome" + (+i + 1)); p ? p.focus() : S.nomes.length < 20 && ACOES.maisNome(); }
});
app.addEventListener("change", e => {
  const { m, k } = e.target.dataset;
  if (m === "som") { S.som = e.target.checked; if (!S.som) Som.parar(); } else if (m === "surpresa") S.surpresa = e.target.checked; else if (m === "esp") S.especiais[k] = e.target.checked; else return;
  ir("montar", false);
});
app.addEventListener("toggle", e => { if (e.target.dataset.d) abertos[e.target.dataset.d] = e.target.open; }, true);
app.addEventListener("submit", e => {
  e.preventDefault();
  if (e.target.dataset.f === "propria") {
    const p = ["p1", "p2"].map(x => document.getElementById(x).value.trim());
    if (!p[0] || !p[1] || limpar(p[0]) === limpar(p[1])) return document.getElementById(p[0] ? "p2" : "p1").focus();
    S.proprias.push(p); ir("montar", false); document.getElementById("p1").focus();
  } else {
    const c = document.getElementById("chute").value; if (!c.trim()) return;
    if (acertou(c, S.P.palavras.casa, S.P.palavras.bicao, S.P.palavras.cat)) return terminar("chute", S.saindo);
    if (S.som) Som.tocar("errou"); delete document.body.dataset.cena; S.chutou = true; ir("saida");
  }
});
// levantar a capa da carta: só enquanto o dedo (ou a tecla) estiver pressionado
const abrir = (t, sim) => { t.closest(".prato").classList.toggle("aberto", sim); if (sim) { S.pedido ??= false; for (const id of ["visto", "naosei"]) document.getElementById(id)?.removeAttribute("disabled"); } };
const baixar = () => document.querySelectorAll(".prato.aberto .capinha").forEach(t => abrir(t, false));
addEventListener("pointerdown", e => { const t = e.target.closest?.("[data-capa]"); if (t) { t.setPointerCapture?.(e.pointerId); abrir(t, true); } });
for (const ev of ["pointerup", "pointercancel", "blur"]) addEventListener(ev, baixar);
document.addEventListener("visibilitychange", baixar);
addEventListener("keydown", e => { const t = e.target.closest?.("[data-capa]"); if (t && (e.key === " " || e.key === "Enter")) { e.preventDefault(); abrir(t, true); } });
addEventListener("keyup", baixar);
addEventListener("contextmenu", e => { if (e.target.closest?.(".prato")) e.preventDefault(); });

/* ---------- aplicativo ---------- */
let convite = null;
function podeInstalar() { return self === top && !matchMedia("(display-mode: standalone)").matches && !navigator.standalone; }
addEventListener("beforeinstallprompt", e => { e.preventDefault(); convite = e; });
if (self === top && "serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

if (S.tela === "regras") S.tela = "inicio";
if (S.tela === "suspense") S.tela = "saida"; // recarregou no meio do suspense
desenhar(); recado();
