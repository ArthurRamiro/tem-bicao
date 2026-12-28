/*
  SOM DO JOGO: os instrumentos são criados na hora pelo navegador (Web Audio) e as vozes
  são arquivos curtos da pasta sons/ (vozes sintéticas, feitas para o jogo).
  Para trocar uma voz, substitua o .mp3 pelo seu, com o mesmo nome.
  Primeiro os instrumentos, depois os arranjos. Cada arranjo devolve sua duração em segundos.
*/
const VOZES = {}, FALAS = ["suspense", "bicao", "para", "acertou", "errou", "casa", "tetra", "vilao", "vixe", "barraco", "pave"];

function instrumentos(c, final) {
  const saida = c.createGain(); saida.connect(final); // a música passa por aqui e abaixa quando alguém fala
  // um segundo de chiado, matéria-prima de caixa, ganzá, vento...
  const ruido = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = ruido.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // sala: eco curto de quadra de escola de samba
  const sala = c.createConvolver(), ir = c.createBuffer(2, c.sampleRate * 1.1, c.sampleRate);
  for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 3.2); }
  sala.buffer = ir; const mandar = c.createGain(); mandar.gain.value = .16; mandar.connect(sala); sala.connect(saida);

  const vol = (t, pico, dur, ataque = .003, pan = 0) => {
    const g = c.createGain(), p = c.createStereoPanner ? c.createStereoPanner() : c.createGain();
    if (p.pan) p.pan.value = pan;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    g.connect(p); p.connect(saida); p.connect(mandar); return g;
  };
  const filtro = (tipo, f, q, destino) => { const x = c.createBiquadFilter(); x.type = tipo; x.frequency.value = f; x.Q.value = q; x.connect(destino); return x; };
  const osc = (tipo, f, t, dur, destino) => { const o = c.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.connect(destino); o.start(t); o.stop(t + dur + .02); return o; };
  const chiado = (t, dur, destino) => { const s = c.createBufferSource(); s.buffer = ruido; s.loop = true; s.connect(destino); s.start(t, Math.random()); s.stop(t + dur + .02); return s; };

  return {
    // toca uma voz e abaixa a música em volta. Devolve a duração (sem o arquivo, segue só a música)
    voz(nome, t, v = 1, reserva = 0, fundo = .42) {
      const b = VOZES[nome]; if (!b) return reserva;
      const s = c.createBufferSource(), g = c.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); g.connect(final); s.start(t);
      saida.gain.setValueAtTime(1, Math.max(0, t - .05)); saida.gain.linearRampToValueAtTime(fundo, t + .04);
      saida.gain.setValueAtTime(fundo, t + b.duration - .08); saida.gain.linearRampToValueAtTime(1, t + b.duration + .1);
      return b.duration;
    },
    // campainha de programa de auditório
    buzina(t, dur = .55, v = 1) { const g = vol(t, .3 * v, dur, .01); g.gain.setValueAtTime(.3 * v, t + dur * .85); const f = filtro("lowpass", 2200, .8, g); [147, 155.6, 220].forEach(h => osc("sawtooth", h, t, dur, f)); },
    // multidão comemorando
    torcida(t, dur, v = 1) { for (const [f, q, a] of [[700, .8, .34], [1500, 1, .22], [2800, 1.2, .08]]) { const g = vol(t, a * v, dur, dur * .22); g.gain.setValueAtTime(a * v, t + dur * .6); chiado(t, dur, filtro("bandpass", f, q, g)); } },
    // louça caindo no chão
    quebra(t, v = 1) { chiado(t, .22, filtro("highpass", 2600, .6, vol(t, .7 * v, .22, .001))); for (let i = 0; i < 11; i++) { const q = t + .015 + i * i * .0065 + i * .012, f = [2093, 3136, 2637, 4186, 3520, 2349, 4699, 3951, 2793, 5274, 3322][i]; osc("sine", f, q, .16, vol(q, .2 * v * (1 - i * .06), .16, .001, i % 2 ? .4 : -.4)); osc("sine", f * 2.76, q, .07, vol(q, .09 * v, .07, .001)); } },
    triangulo(t, v = 1) { [[1, .2], [2.76, .12], [5.4, .06]].forEach(([m, a]) => osc("sine", 1568 * m, t, 1.1, vol(t, a * v, 1.1 / Math.sqrt(m), .001, .2))); },
    // o grave vem com harmônicos, para bater forte também no alto-falante pequeno do celular
    surdo(t, v = 1, f = 78, dur = .55) {
      const g = vol(t, .95 * v, dur), o = osc("sine", f * 2.4, t, dur, g); o.frequency.exponentialRampToValueAtTime(f, t + .07);
      const h = vol(t, .42 * v, dur * .5), q = osc("triangle", f * 4.6, t, dur * .5, h); q.frequency.exponentialRampToValueAtTime(f * 2.5, t + .06);
      chiado(t, .05, filtro("lowpass", 900, .7, vol(t, .5 * v, .05)));
    },
    caixa(t, v = 1) { chiado(t, .1, filtro("bandpass", 3400, .6, vol(t, .55 * v, .1, .002, .15))); osc("triangle", 215, t, .06, vol(t, .28 * v, .06, .002, .15)); },
    tamborim(t, v = 1) { const o = osc("triangle", 980, t, .07, vol(t, .6 * v, .07, .001, -.4)); o.frequency.exponentialRampToValueAtTime(640, t + .05); chiado(t, .03, filtro("bandpass", 2600, 1.2, vol(t, .4 * v, .03, .001, -.4))); },
    ganza(t, v = 1) { chiado(t, .06, filtro("highpass", 6500, .7, vol(t, .3 * v, .06, .012, .45))); },
    agogo(t, alto, v = 1) { const f = alto ? 1245 : 832; [[1, .26], [2.71, .1], [4.15, .05]].forEach(([m, a]) => osc("sine", f * m, t, .34, vol(t, a * v, .34 / Math.sqrt(m), .002, .35))); },
    prato(t, v = 1) { chiado(t, 1.5, filtro("highpass", 4200, .5, vol(t, .3 * v, 1.5, .004))); },
    // apito de mestre de bateria: dois tons quase iguais que "brigam", mais a bolinha girando
    apito(t, dur, v = 1) {
      const g = vol(t, .15 * v, dur + .05, .012, -.1); g.gain.setValueAtTime(.15 * v, t + dur * .85);
      const treme = c.createGain(); treme.gain.value = .6; treme.connect(g);
      const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 38; lg.gain.value = .4; l.connect(lg); lg.connect(treme.gain); l.start(t); l.stop(t + dur + .1);
      osc("sine", 2330, t, dur, treme); osc("sine", 2465, t, dur, treme); chiado(t, dur, filtro("bandpass", 2400, 5, treme));
    },
    // cuíca: som "esfregado" que escorrega de uma nota a outra. pontos = [[tempo 0..1, frequência], ...]
    cuica(t, dur, pontos, v = 1, pan = 0) {
      const g = vol(t, .5 * v, dur, .025, pan); g.gain.setValueAtTime(.5 * v, t + dur * .6);
      const boca = filtro("bandpass", 1000, 1.1, g), corpo = c.createGain(); corpo.gain.value = .8; corpo.connect(g);
      const esfrega = c.createGain(); esfrega.gain.value = .75; esfrega.connect(boca); esfrega.connect(corpo);
      const l = c.createOscillator(), lg = c.createGain(); l.type = "sawtooth"; l.frequency.value = 31; lg.gain.value = .25; l.connect(lg); lg.connect(esfrega.gain); l.start(t); l.stop(t + dur + .05);
      const a = osc("triangle", pontos[0][1], t, dur, esfrega), sg = c.createGain(); sg.gain.value = .22; sg.connect(boca); const b = osc("sawtooth", pontos[0][1], t, dur, sg);
      for (const [p, f] of pontos.slice(1)) { for (const o of [a, b]) o.frequency.exponentialRampToValueAtTime(f, t + p * dur); boca.frequency.linearRampToValueAtTime(f * 2.1, t + p * dur); }
    },
    // berimbau: arame com a cabaça abrindo e fechando (o "uá")
    berimbau(t, solto = true, v = 1, dur = .95) {
      const f = solto ? 147 : 165, g = vol(t, .6 * v, dur, .002, -.15), uau = filtro("peaking", 420, 1.4, g); uau.gain.value = 13;
      uau.frequency.setValueAtTime(420, t); uau.frequency.linearRampToValueAtTime(1050, t + .16); uau.frequency.linearRampToValueAtTime(480, t + .5);
      [[1, .5], [2, .42], [3.01, .3], [4.03, .2], [5.06, .15], [6.1, .1], [8.2, .06]].forEach(([m, a], k) => {
        const h = c.createGain(); h.gain.setValueAtTime(a, t); h.gain.exponentialRampToValueAtTime(.001, t + dur / (1 + k * .28)); h.connect(uau); osc("sine", f * m, t, dur, h);
      });
      chiado(t, .02, filtro("bandpass", 2800, 1, vol(t, .4 * v, .02, .001, -.15)));
    },
    // a moeda encostando de leve no arame: "tch"
    chique(t, v = 1) { osc("square", 330, t, .07, filtro("bandpass", 2100, 2.5, vol(t, .8 * v, .08, .002, -.15))); chiado(t, .05, filtro("bandpass", 3200, 1.4, vol(t, .7 * v, .05, .002, -.15))); },
    caxixi(t, v = 1) { chiado(t, .09, filtro("bandpass", 5200, 1.1, vol(t, .6 * v, .09, .02, .3))); },
    vento(t, dur, v = 1) { const f = filtro("bandpass", 500, 1.6, vol(t, .55 * v, dur, dur * .8)); f.frequency.setValueAtTime(420, t); f.frequency.exponentialRampToValueAtTime(2600, t + dur * .95); chiado(t, dur, f); },
    // assobio de desenho animado: vai caindo e tremendo cada vez mais
    queda(t, dur, v = 1) {
      const g = vol(t, .3 * v, dur + .05, .05); g.gain.setValueAtTime(.3 * v, t + dur * .9);
      const o = osc("sine", 1980, t, dur, g), h = c.createGain(); h.gain.value = .14; h.connect(g); const o2 = osc("triangle", 3960, t, dur, h);
      o.frequency.exponentialRampToValueAtTime(290, t + dur); o2.frequency.exponentialRampToValueAtTime(580, t + dur);
      const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 8.5; lg.gain.setValueAtTime(4, t); lg.gain.linearRampToValueAtTime(46, t + dur); l.connect(lg); lg.connect(o.frequency); l.start(t); l.stop(t + dur);
    },
    // o paraquedas abrindo: "FUAP!"
    fuap(t) {
      const f = filtro("lowpass", 3200, .8, vol(t, 1.1, .42, .004)); f.frequency.setValueAtTime(3600, t); f.frequency.exponentialRampToValueAtTime(240, t + .38); chiado(t, .42, f);
      const o = osc("sine", 120, t, .3, vol(t, .8, .3)); o.frequency.exponentialRampToValueAtTime(260, t + .12); o.frequency.exponentialRampToValueAtTime(90, t + .3);
    },
  };
}

// levada de samba: n compassos a partir de t. Cada passo é uma semicolcheia.
function batucada(I, t, compassos, v = 1, bpm = 138) {
  const p = 60 / bpm / 4, tel = "x.x.x.xx.x.x.xx.", ago = "a..b.b..a.a..bb.";
  for (let i = 0; i < compassos * 8; i++) {
    const q = t + i * p + (i % 2 ? p * .1 : 0), k = i % 16;
    I.ganza(q, (i % 4 === 0 || i % 4 === 3 ? 1 : .55) * v);
    I.caixa(q, (i % 4 === 3 || i % 4 === 0 ? .5 : .2) * v);
    if (tel[k] === "x") I.tamborim(q, .85 * v);
    if (ago[k] !== ".") I.agogo(q, ago[k] === "a", .7 * v);
    if (i % 8 === 0) I.surdo(q, .55 * v, 98, .16);
    if (i % 8 === 4) I.surdo(q, v, 74, .5);
  }
  return t + compassos * 8 * p;
}

const BATIDAS = [0, .92, 1.62, 2.14, 2.54, 2.86]; // coração do suspense: cada vez mais rápido
const SUSPENSE = 3.5;
const ARRANJOS = {
  // rufar crescendo, todo mundo "ééééé..." e a paradinha (o silêncio antes de revelar)
  suspense(I, t) {
    BATIDAS.forEach((b, i) => { I.surdo(t + b, .6 + i * .08, 74); I.surdo(t + b + .17, .3 + i * .05, 92, .25); });
    for (let x = .1; x < 3.1; x += .055) I.caixa(t + x, .12 + Math.pow(x / 3.1, 2) * .85);
    I.voz("suspense", t + .1, .8, 0, .8);
    I.surdo(t + 3.13, 1, 70, .3); I.caixa(t + 3.13, 1);
    return SUSPENSE;
  },
  // flagrante: apito, "Ih, rapaz... é o bicão!", a cuíca ri e a bateria entra
  bicao(I, t) {
    I.surdo(t, 1.1, 66, .8); I.prato(t, 1); I.apito(t + .02, .12); I.apito(t + .18, .26);
    const f = t + .55, q = f + I.voz("bicao", f, 1.05, .5) + .04;
    [880, 820, 760, 700, 620].forEach((n, i) => I.cuica(q + i * .17, .155, [[0, n * .62], [.35, n], [1, n * .55]], 1, i % 2 ? .25 : -.25));
    const x = batucada(I, q, 3, .8);
    I.cuica(x - 1.0, .85, [[0, 360], [.25, 900], [.5, 620], [.75, 980], [1, 420]], .9);
    I.surdo(x, 1.1, 66, .7); I.prato(x, .8); I.agogo(x, true, 1); I.apito(x, .1);
    return x - t + .9;
  },
  // despenca assobiando, FUAP!, a vó comenta e o berimbau fica por baixo
  para(I, t) {
    I.queda(t, 1.5); I.vento(t, 1.5);
    const a = t + 1.52; I.fuap(a); I.surdo(a, .9, 70, .5);
    const v = a + .4, d = I.voz("para", v, 1.15, 0, .3), p = .165, r = "cc.B.b.Bcc.b.B..", b = a + .5;
    const voltas = d ? 2 : 1;
    for (let k = 0; k < voltas; k++) [...r].forEach((x, i) => { const q = b + (i + k * 16) * p; if (x === "c") I.chique(q, .9); if (x === "B") I.berimbau(q, true, 1); if (x === "b") I.berimbau(q, false, .95); if (x !== "." || i % 4 === 2) I.caxixi(q, x === "c" ? .6 : 1); });
    const z = b + voltas * 16 * p; I.berimbau(z, true, 1.1, 1.5); I.caxixi(z, 1.1);
    return z - t + 1.4;
  },
  // o Paraquedista acertou a palavra: o menino grita e a bateria explode
  acertou(I, t) {
    I.prato(t, 1); I.surdo(t, 1.1, 70, .5); I.agogo(t, true, 1); I.agogo(t + .11, true, .8);
    const q = t + .22 + I.voz("acertou", t + .22, 1.15, .3); I.torcida(q - .3, 3.4, .55);
    const x = batucada(I, q, 4, .95); I.surdo(x, 1.1, 66, .8); I.prato(x, 1); I.agogo(x, true, 1); return x - t + 1;
  },
  errou(I, t) { I.buzina(t, .32, .8); const d = I.voz("errou", t + .34, 1.1, .1, .5); I.surdo(t + .34 + d, .9, 66, .5); I.cuica(t + .42 + d, .6, [[0, 520], [.3, 560], [1, 260]], .7); return 1.2 + d; },
  // injustiça: "Que deselegante!", a cuíca chora e o surdo cai
  casa(I, t) {
    I.surdo(t, .9, 70, .6);
    const q = t + .3 + I.voz("casa", t + .3, 1.1, -.18);
    I.cuica(q, .5, [[0, 700], [.3, 760], [1, 470]], .9); I.cuica(q + .56, 1.0, [[0, 600], [.2, 640], [.6, 400], [1, 250]], .95);
    [0, .1, .17, .22].forEach((x, i) => I.caixa(q + 1.6 + x, .4 - i * .07)); I.surdo(q + 1.86, .8, 62, .6);
    return q - t + 2.5;
  },
  // a casa venceu: "É TETRA!" com torcida e bateria
  tetra(I, t) {
    I.apito(t, .12); I.apito(t + .17, .2); I.torcida(t + .2, 6.4, .6); const f = t + .45;
    I.surdo(f, 1.1, 70, .5); const x = batucada(I, f, 6, .85); I.voz("tetra", f, 1.35, 0, .28);
    I.surdo(x, 1.1, 66, .8); I.prato(x, 1); I.agogo(x, true, 1); return x - t + 1.2;
  },
  // os penetras venceram: risada de vilão caindo no samba
  vilao(I, t) {
    I.surdo(t, 1.1, 58, 1); I.prato(t, .7); const d = I.voz("vilao", t + .2, 1.1, .3, .5);
    [.9, 1.8, 2.7].forEach(b => d > 1 && I.surdo(t + b, .8, 60, .6)); const q = t + Math.max(.5, d - .75);
    I.cuica(q, .5, [[0, 380], [.5, 900], [1, 520]], .8); const x = batucada(I, q, 3, .9); I.surdo(x, 1.1, 62, .8); I.prato(x, 1); return x - t + 1;
  },
  vixe(I, t) { I.triangulo(t, .9); I.triangulo(t + .16, .7); const d = I.voz("vixe", t + .3, 1.1); I.tamborim(t + .4 + d); I.tamborim(t + .52 + d); I.surdo(t + .7 + d, .7, 78, .4); return 1.3 + d; },
  barraco(I, t) { const d = I.voz("barraco", t + .05, 1.15); I.quebra(t + .1 + d, 1); I.surdo(t + .1 + d, 1, 66, .6); I.quebra(t + .55 + d, .6); [0, .08, .16, .24, .32].forEach((x, i) => I.caixa(t + .75 + d + x, .5 + i * .1)); I.prato(t + 1.2 + d, .9); return 2.4 + d; },
  // ba-dum-tss
  pave(I, t) { const d = I.voz("pave", t, 1.1); I.caixa(t + d + .02, .9); I.surdo(t + d + .2, 1, 88, .3); I.prato(t + d + .42, 1.1); I.caixa(t + d + .42, .6); return d + 1.7; },
};

const Som = {
  ctx: null, bus: null,
  // busca e prepara as vozes assim que o jogo abre (ficam guardadas para jogar sem internet)
  async carregar() {
    const C = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!C) return;
    const c = new C(1, 1, 44100);
    await Promise.all(FALAS.map(async n => {
      try { const r = await fetch(`sons/${n}.mp3`); if (!r.ok) return; const d = await r.arrayBuffer(); VOZES[n] = await new Promise((ok, no) => { const p = c.decodeAudioData(d, ok, no); p?.catch?.(no); }); } catch {}
    }));
  },
  // o celular só libera áudio depois de um toque: chamar sempre a partir de um botão
  acordar() {
    try {
      if (navigator.audioSession) navigator.audioSession.type = "playback"; // iPhone: toca mesmo no modo silencioso
      this.ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state !== "running") this.ctx.resume();
    } catch { this.ctx = null; }
  },
  parar() {
    if (!this.bus) return;
    const b = this.bus, t = this.ctx.currentTime; this.bus = null;
    b.gain.cancelScheduledValues(t); b.gain.setValueAtTime(b.gain.value, t); b.gain.linearRampToValueAtTime(0, t + .06); setTimeout(() => b.disconnect(), 120);
  },
  montar(c, nome, t) {
    const bus = c.createGain(), comp = c.createDynamicsCompressor(), fim = c.createGain();
    comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .16; fim.gain.value = .66;
    const limpa = c.createBiquadFilter(); limpa.type = "highpass"; limpa.frequency.value = 45;
    bus.connect(limpa); limpa.connect(comp); comp.connect(fim); fim.connect(c.destination);
    const I = instrumentos(c, bus); let q = t;
    for (const n of [].concat(nome)) q += ARRANJOS[n](I, q); // lista = um depois do outro
    return [bus, q - t];
  },
  tocar(nome) {
    this.parar(); this.acordar(); if (!this.ctx) return;
    try { [this.bus] = this.montar(this.ctx, nome, this.ctx.currentTime + .04); } catch {}
  },
};
const vibrar = p => { try { navigator.vibrate?.(p); } catch {} };
