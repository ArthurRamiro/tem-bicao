/*
  SOM DO JOGO: tudo é criado na hora pelo navegador (Web Audio), sem arquivos de áudio.
  Primeiro os instrumentos, depois os arranjos. Cada arranjo devolve sua duração em segundos.
*/
function instrumentos(c, saida) {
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
  // a bateria esquenta, a cuíca pergunta e... paradinha! (o silêncio antes de revelar)
  suspense(I, t) {
    BATIDAS.forEach((b, i) => { I.surdo(t + b, .6 + i * .08, 74); I.surdo(t + b + .17, .3 + i * .05, 92, .25); });
    for (let x = .5; x < 3.1; x += .058) I.caixa(t + x, .05 + Math.pow((x - .5) / 2.6, 2) * .75);
    I.cuica(t + 1.02, .5, [[0, 330], [.35, 420], [1, 640]], .5, -.2);
    I.cuica(t + 2.2, .62, [[0, 380], [.3, 480], [1, 880]], .75, .2);
    I.surdo(t + 3.1, 1, 70, .3); I.caixa(t + 3.1, 1);
    return SUSPENSE;
  },
  // flagrante: apito do mestre, a cuíca dá risada e a bateria entra com tudo
  bicao(I, t) {
    I.surdo(t, 1.1, 66, .8); I.prato(t, 1.1); I.apito(t + .02, .13); I.apito(t + .2, .13); I.apito(t + .38, .5);
    let q = t + .98;
    [880, 820, 760, 700, 620].forEach((f, i) => I.cuica(q + i * .17, .155, [[0, f * .62], [.35, f], [1, f * .55]], 1, i % 2 ? .25 : -.25));
    q = batucada(I, t + 1.0, 3, .8);
    I.cuica(q - 1.0, .85, [[0, 360], [.25, 900], [.5, 620], [.75, 980], [1, 420]], .9);
    I.surdo(q, 1.1, 66, .7); I.prato(q, .8); I.agogo(q, true, 1); I.apito(q, .1);
    return q - t + .9;
  },
  // despenca assobiando, FUAP!, abre o paraquedas e pousa balançando no berimbau
  para(I, t) {
    I.queda(t, 1.5); I.vento(t, 1.5);
    const a = t + 1.52; I.fuap(a); I.surdo(a, .9, 70, .5);
    const p = .165, r = "cc.B.b.Bcc.b.B..", b = a + .5; // toque de Angola: tch tch dom dim dom
    [...r].forEach((x, i) => { const q = b + i * p; if (x === "c") I.chique(q, .9); if (x === "B") I.berimbau(q, true, 1); if (x === "b") I.berimbau(q, false, .95); if (x !== "." || i % 4 === 2) I.caxixi(q, x === "c" ? .6 : 1); });
    I.berimbau(b + 16 * p, true, 1.1, 1.5); I.caxixi(b + 16 * p, 1.1);
    return 1.52 + .5 + 16 * p + 1.4;
  },
  // injustiça: a cuíca chora e o surdo cai
  casa(I, t) {
    I.surdo(t, .9, 70, .6);
    I.cuica(t + .12, .5, [[0, 700], [.3, 760], [1, 470]], .9); I.cuica(t + .68, 1.0, [[0, 600], [.2, 640], [.6, 400], [1, 250]], .95);
    [0, .1, .17, .22].forEach((x, i) => I.caixa(t + 1.72 + x, .4 - i * .07)); I.surdo(t + 1.98, .8, 62, .6);
    return 2.6;
  },
  vitoria(I, t) { I.apito(t, .12); I.apito(t + .17, .12); I.apito(t + .34, .28); const q = batucada(I, t + .7, 4, .9); I.surdo(q, 1.1, 66, .8); I.prato(q, 1); I.agogo(q, true, 1); return q - t + 1; },
};

const Som = {
  ctx: null, bus: null,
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
    comp.threshold.value = -14; comp.ratio.value = 5; comp.attack.value = .004; comp.release.value = .16; fim.gain.value = .73;
    const limpa = c.createBiquadFilter(); limpa.type = "highpass"; limpa.frequency.value = 45;
    bus.connect(limpa); limpa.connect(comp); comp.connect(fim); fim.connect(c.destination);
    return [bus, ARRANJOS[nome](instrumentos(c, bus), t)];
  },
  tocar(nome) {
    this.parar(); this.acordar(); if (!this.ctx) return;
    try { [this.bus] = this.montar(this.ctx, nome, this.ctx.currentTime + .04); } catch {}
  },
};
const vibrar = p => { try { navigator.vibrate?.(p); } catch {} };
