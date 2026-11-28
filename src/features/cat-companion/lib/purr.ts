type LegacyWindow = Window & { webkitAudioContext?: typeof AudioContext };

let ctx: AudioContext | null = null;

export function startPurr(): () => void {
  try {
    const legacyWindow: LegacyWindow = window;
    const AC = window.AudioContext ?? legacyWindow.webkitAudioContext;
    if (!AC) return () => {};
    ctx ??= new AC();
    const ac = ctx;
    void ac.resume();
    const len = ac.sampleRate * 2;
    const buf = ac.createBuffer(1, len, ac.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02;
      data[i] = last * 3.5;
    }
    const src = ac.createBufferSource();
    src.buffer = buf;
    src.loop = true;
    const lp = ac.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    const amp = ac.createGain();
    amp.gain.value = 0.5;
    const lfo = ac.createOscillator();
    lfo.frequency.value = 24;
    const depth = ac.createGain();
    depth.gain.value = 0.5;
    const out = ac.createGain();
    out.gain.setValueAtTime(0, ac.currentTime);
    out.gain.linearRampToValueAtTime(0.35, ac.currentTime + 0.3);
    lfo.connect(depth).connect(amp.gain);
    src.connect(lp).connect(amp).connect(out).connect(ac.destination);
    src.start();
    lfo.start();
    return () => {
      out.gain.cancelScheduledValues(ac.currentTime);
      out.gain.setValueAtTime(out.gain.value, ac.currentTime);
      out.gain.linearRampToValueAtTime(0, ac.currentTime + 0.4);
      setTimeout(() => {
        try {
          src.stop();
          lfo.stop();
        } catch {
          /* уже остановлено */
        }
      }, 450);
    };
  } catch {
    return () => {};
  }
}
