// Shared local Web Audio ambient noise engine (Rain / Warm brown noise / Wind).
// Zero downloads, zero network requests, 2-second looping buffer for low RAM.

export function createAmbientEngine() {
  let ctx = null, gain = null, nodes = [], kind = 'off';
  const scale = (k) => (k === 'brown' ? 0.45 : k === 'rain' ? 0.35 : 0.32);

  const stop = () => {
    for (const n of nodes) { try { n.stop?.(); n.disconnect?.(); } catch {} }
    nodes = [];
    if (ctx) { try { ctx.close(); } catch {} ctx = null; gain = null; }
    kind = 'off';
  };

  const setVolume = (volPct) => {
    if (gain && ctx) gain.gain.setTargetAtTime((Number(volPct) / 100) * scale(kind), ctx.currentTime, 0.05);
  };

  const start = (next, volPct = 35) => {
    stop();
    if (!next || next === 'off') return;
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    ctx = new Ctx();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    if (next === 'brown') {
      let last = 0;
      for (let i = 0; i < len; i++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; data[i] = last * 3.5; }
    } else {
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + w * 0.0555179; b1 = 0.99332 * b1 + w * 0.0750759;
        b2 = 0.96900 * b2 + w * 0.1538520; b3 = 0.86650 * b3 + w * 0.3104856;
        b4 = 0.55000 * b4 + w * 0.5329522; b5 = -0.7616 * b5 - w * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11; b6 = w * 0.115926;
      }
    }
    const src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    gain = ctx.createGain();
    gain.gain.value = (Number(volPct) / 100) * scale(next);
    nodes.push(src, gain);

    if (next === 'rain') {
      const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 260;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
      src.connect(hp); hp.connect(lp); lp.connect(gain); nodes.push(hp, lp);
    } else if (next === 'wind') {
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 380; bp.Q.value = 0.7;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.14;
      const lg = ctx.createGain(); lg.gain.value = 180;
      lfo.connect(lg); lg.connect(bp.frequency); lfo.start();
      src.connect(bp); bp.connect(gain); nodes.push(bp, lfo, lg);
    } else {
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420;
      src.connect(lp); lp.connect(gain); nodes.push(lp);
    }
    gain.connect(ctx.destination);
    src.start();
    kind = next;
  };

  return { start, stop, setVolume, current: () => kind };
}
