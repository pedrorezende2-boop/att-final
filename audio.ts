// Web Audio API Synthesizer for high-fidelity interactive tactile chimes
let audioCtx: AudioContext | null = null;
let isMuted = false;

// Safe lazy initialization of AudioContext on first user interaction
function getAudioContext(): AudioContext | null {
  if (isMuted) return null;
  if (!audioCtx) {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        audioCtx = new AudioContextClass();
      }
    } catch (e) {
      console.warn('Web Audio API not supported in this environment', e);
    }
  }
  
  // Resume context if suspended by browser autoplay policy
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  
  return audioCtx;
}

export const setMutedState = (muted: boolean) => {
  isMuted = muted;
  if (muted && audioCtx) {
    audioCtx.close().then(() => {
      audioCtx = null;
    });
  }
};

export const getMutedState = () => isMuted;

// Subtle snappier tick sound for tab switching or hover clicks
export const playTick = () => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  // Soft triangle wave for friendly tone
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(1200, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.04);

  gain.gain.setValueAtTime(0.04, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.05);
};

// Warm organic double chime when a user Likes a post (feels super satisfying!)
export const playHeartChime = () => {
  const ctx = getAudioContext();
  if (!ctx) return;

  // First quick pulse
  const osc1 = ctx.createOscillator();
  const gain1 = ctx.createGain();
  osc1.connect(gain1);
  gain1.connect(ctx.destination);
  osc1.type = 'sine';
  osc1.frequency.setValueAtTime(440, ctx.currentTime);
  osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.06);
  gain1.gain.setValueAtTime(0.08, ctx.currentTime);
  gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
  osc1.start(ctx.currentTime);
  osc1.stop(ctx.currentTime + 0.1);

  // Second harmonic chime with slight offset
  setTimeout(() => {
    const ctx2 = getAudioContext();
    if (!ctx2) return;
    const osc2 = ctx2.createOscillator();
    const gain2 = ctx2.createGain();
    osc2.connect(gain2);
    gain2.connect(ctx2.destination);
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(523.25, ctx2.currentTime); // C5 string
    osc2.frequency.exponentialRampToValueAtTime(1046.5, ctx2.currentTime + 0.15);
    gain2.gain.setValueAtTime(0.06, ctx2.currentTime);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx2.currentTime + 0.18);
    osc2.start(ctx2.currentTime);
    osc2.stop(ctx2.currentTime + 0.2);
  }, 45);
};

// Dynamic sweep/pop sound when a post is successfully published
export const playPublishSound = () => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sine';
  osc.frequency.setValueAtTime(261.63, ctx.currentTime); // C4
  osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.22);

  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.26);
};

// A low buzz/sweep for repoting or unfollowing
export const playWhoosh = () => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sine';
  osc.frequency.setValueAtTime(600, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);

  gain.gain.setValueAtTime(0.06, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.18);
};

// Futuristic digital glitch chime for AI features or reset settings
export const playGlitchSound = () => {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(1500, now);
  osc.frequency.setValueAtTime(900, now + 0.04);
  osc.frequency.setValueAtTime(1800, now + 0.08);

  gain.gain.setValueAtTime(0.03, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);

  osc.start(now);
  osc.stop(now + 0.16);
};
