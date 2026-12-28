/*
  SONS DO JOGO: efeitos curtos e simples, criados na hora pelo navegador (Web Audio), sem arquivos.
  Poucos instrumentos, para tudo soar como o mesmo jogo: marimba (madeira), pandeiro, surdo e tamborim.
  Cada som em SONS recebe os instrumentos e o instante de início, e devolve a duração em segundos.
*/
const NOTAS = { C: 0, "C#": 1, D: 2, Eb: 3, E: 4, F: 5, "F#": 6, G: 7, Ab: 8, A: 9, Bb: 10, B: 11 };
const freq = n => { const [, l, o] = n.match(/^(\D+)(\d)$/); return 440 * 2 ** ((NOTAS[l] - 9) / 12 + (+o - 4)); };

function instrumentos(c, saida) {
  const ruido = c.createBuffer(1, c.sampleRate, c.sampleRate), d = ruido.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  // um pouquinho de sala, para não soar seco
  const sala = c.createConvolver(), ir = c.createBuffer(2, c.sampleRate * .7, c.sampleRate);
  for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * (1 - i / x.length) ** 4; }
  sala.buffer = ir; const mandar = c.createGain(); mandar.gain.value = .1; mandar.connect(sala); sala.connect(saida);

  const vol = (t, pico, dur, ataque = .003) => { const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(pico, t + ataque); g.gain.exponentialRampToValueAtTime(.0001, t + dur); g.connect(saida); g.connect(mandar); return g; };
  const filtro = (tipo, f, q, destino) => { const x = c.createBiquadFilter(); x.type = tipo; x.frequency.value = f; x.Q.value = q; x.connect(destino); return x; };
  const osc = (tipo, f, t, dur, destino) => { const o = c.createOscillator(); o.type = tipo; o.frequency.setValueAtTime(f, t); o.connect(destino); o.start(t); o.stop(t + dur + .02); return o; };
  const chiado = (t, dur, destino) => { const s = c.createBufferSource(); s.buffer = ruido; s.loop = true; s.connect(destino); s.start(t, Math.random() * .5); s.stop(t + dur + .02); };

  return {
    marimba(t, nota, v = 1, dur = .7) { const f = freq(nota); osc("sine", f, t, dur, vol(t, .5 * v, dur)); osc("sine", f * 2, t, dur * .5, vol(t, .09 * v, dur * .5)); osc("sine", f * 3.93, t, .16, vol(t, .16 * v, .16, .001)); osc("sine", f * 9.2, t, .04, vol(t, .05 * v, .04, .001)); },
    surdo(t, v = 1, dur = .4) { const o = osc("sine", 240, t, dur, vol(t, .55 * v, dur)); o.frequency.exponentialRampToValueAtTime(112, t + .06); const h = osc("triangle", 640, t, dur * .5, vol(t, .4 * v, dur * .5)); h.frequency.exponentialRampToValueAtTime(330, t + .05); },
    pandeiro(t, v = 1) { chiado(t, .09, filtro("highpass", 6000, .7, vol(t, .2 * v, .09, .004))); osc("sine", 7100, t, .06, vol(t, .025 * v, .06)); },
    tamborim(t, v = 1) { const o = osc("triangle", 900, t, .06, vol(t, .3 * v, .06, .001)); o.frequency.exponentialRampToValueAtTime(620, t + .04); },
    caixa(t, v = 1) { chiado(t, .08, filtro("bandpass", 2800, .6, vol(t, .32 * v, .08, .002))); },
    prato(t, v = 1) { chiado(t, .9, filtro("highpass", 5200, .5, vol(t, .16 * v, .9, .003))); },
    // papel deslizando na mesa
    papel(t, v = 1) { const f = filtro("bandpass", 1600, .8, vol(t, .4 * v, .13, .035)); f.frequency.setValueAtTime(1200, t); f.frequency.exponentialRampToValueAtTime(3800, t + .12); chiado(t, .13, f); },
    // assobio curto descendo e o paraquedas abrindo macio
    queda(t, dur, v = 1) { const g = vol(t, .2 * v, dur + .04, .04); g.gain.setValueAtTime(.2 * v, t + dur * .8); osc("sine", 1250, t, dur, g).frequency.exponentialRampToValueAtTime(390, t + dur); },
    puf(t, v = 1) { const f = filtro("lowpass", 1500, .7, vol(t, .6 * v, .24, .008)); f.frequency.setValueAtTime(1700, t); f.frequency.exponentialRampToValueAtTime(260, t + .22); chiado(t, .24, f); },
  };
}
// toca uma sequência na marimba: [[quando, nota, força], ...]
const melodia = (I, t, seq, dur) => seq.forEach(([q, n, v = 1]) => I.marimba(t + q, n, v, dur));

const BATIDAS = [0, .7, 1.25, 1.65], SUSPENSE = 2.3; // o rosto na tela pulsa junto (css: pulsa)
const SONS = {
  // escolher a carta
  carta(I, t) { I.papel(t); I.tamborim(t + .1, .5); return .3; },
  // coração acelerando, uma batida final e um respiro antes de revelar
  suspense(I, t) {
    BATIDAS.forEach((b, i) => { I.surdo(t + b, .6 + i * .1); I.surdo(t + b + .15, .35 + i * .05, .25); });
    for (let x = .9; x < 1.92; x += .065) I.caixa(t + x, .06 + (x - .9) * .3);
    I.surdo(t + 1.95, 1); I.caixa(t + 1.95, .7); return SUSPENSE;
  },
  // pego no flagra: "tcharam!" alegre
  bicao(I, t) { I.surdo(t, .9); melodia(I, t, [[0, "G4", .8], [.1, "C5", .85], [.2, "E5", .9]]); [["C5", .7], ["E5", .7], ["G5", 1]].forEach(([n, v]) => I.marimba(t + .36, n, v, 1.1)); I.surdo(t + .36, 1); I.prato(t + .36, .9); return 1.4; },
  // assobio, puf, e duas notinhas balançando
  para(I, t) { I.queda(t, .75); I.puf(t + .78); I.surdo(t + .78, .6, .3); melodia(I, t + 1.05, [[0, "E5", .7], [.2, "C5", .7], [.4, "E5", .55], [.6, "C5", .55]]); return 2.2; },
  // injustiça: três notas tristes descendo
  casa(I, t) { melodia(I, t, [[0, "G4"], [.26, "Eb4"], [.52, "C4"]], 1); I.surdo(t + .52, .6, .5); return 1.6; },
  // acertou a palavra: escadinha subindo
  acertou(I, t) { melodia(I, t, [[0, "C5", .8], [.08, "E5", .8], [.16, "G5", .85], [.24, "C6", 1], [.4, "G5", .6], [.48, "C6", .9]], .8); I.pandeiro(t + .24); I.pandeiro(t + .48); return 1.4; },
  // errou: duas notas graves
  errou(I, t) { melodia(I, t, [[0, "E4", .9], [.2, "Eb4", 1]], .6); I.surdo(t + .2, .5, .3); return .9; },
  // a casa venceu: frase curta com balanço de samba
  tetra(I, t) {
    melodia(I, t, [[0, "G4", .9], [.18, "C5", .9], [.36, "E5", .9], [.63, "D5", .8], [.81, "E5", .9], [1.08, "G5", 1]], .8);
    for (let i = 0; i < 14; i++) I.pandeiro(t + i * .09, i % 4 === 0 || i % 4 === 3 ? 1 : .5);
    [0, .36, .72, 1.08].forEach((q, i) => I.surdo(t + q, i % 2 ? .9 : .55, .3)); [.09, .27, .54, .81, .99].forEach(q => I.tamborim(t + q, .6));
    const f = t + 1.44; [["C5", .8], ["E5", .8], ["G5", .8], ["C6", 1]].forEach(([n, v]) => I.marimba(f, n, v, 1.3)); I.surdo(f, 1, .5); I.prato(f, 1); return 2.7;
  },
  // os penetras venceram: passinhos de malandro saindo de fininho
  vilao(I, t) { melodia(I, t, [[0, "A4"], [.22, "C5", .9], [.44, "B4", .9], [.66, "Ab4", .9], [.88, "A4", 1]], .6); [0, .44, .88].forEach(q => I.surdo(t + q, .6, .28)); [.22, .66].forEach(q => I.tamborim(t + q, .6)); I.marimba(t + 1.2, "E4", .8, 1); I.marimba(t + 1.2, "A4", .9, 1); I.surdo(t + 1.2, .9, .5); return 2.1; },
  // empate: duas notas que não se decidem
  vixe(I, t) { melodia(I, t, [[0, "D5", .8], [.16, "F5", .8], [.32, "D5", .8], [.48, "F5", .8]], .45); return .9; },
  // barraco: batida rápida e um tapa na mesa
  barraco(I, t) { for (let i = 0; i < 9; i++) I.caixa(t + i * .055, .3 + i * .07); I.surdo(t + .5, 1); I.caixa(t + .5, 1); I.marimba(t + .5, "A4", .5, .5); I.marimba(t + .5, "Bb4", .5, .5); return 1; },
  // piada ruim: ba-dum-tss
  pave(I, t) { I.caixa(t, .8); I.surdo(t + .17, .9, .25); I.prato(t + .4, 1.1); I.caixa(t + .4, .5); return 1.2; },
};

// acerto fino para todos soarem na mesma altura
const VOLUME = { carta: 3, para: 1.9, pave: 1.7, vixe: 1.6, suspense: 1.3, casa: 1.2, errou: 1.1 };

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
    comp.threshold.value = -14; comp.ratio.value = 4; comp.attack.value = .004; comp.release.value = .15; fim.gain.value = .56;
    bus.connect(comp); comp.connect(fim); fim.connect(c.destination);
    let q = t;
    for (const n of [].concat(nome)) { const g = c.createGain(); g.gain.value = VOLUME[n] || 1; g.connect(bus); q += SONS[n](instrumentos(c, g), q); } // lista = um depois do outro
    return [bus, q - t];
  },
  tocar(nome) {
    this.parar(); this.acordar(); if (!this.ctx) return;
    try { [this.bus] = this.montar(this.ctx, nome, this.ctx.currentTime + .03); } catch {}
  },
};
const vibrar = p => { try { navigator.vibrate?.(p); } catch {} };
