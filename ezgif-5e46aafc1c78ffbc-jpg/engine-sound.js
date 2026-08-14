/**
 * VR38DETT Engine Sound Simulator — synthesized via Web Audio API.
 * No audio files needed; everything is generated in-browser.
 */

let audioCtx = null;
let isRevving = false;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

function revEngineSound() {
  if (isRevving) return; // prevent overlapping revs
  isRevving = true;

  const ctx = getAudioContext();
  if (ctx.state === 'suspended') ctx.resume();

  const now = ctx.currentTime;
  const duration = 2.6; // total rev length in seconds

  // ---- Master gain (overall volume envelope) ----
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0, now);
  masterGain.connect(ctx.destination);

  // ---- Engine body: sawtooth oscillators for a growly V6 tone ----
  const osc1 = ctx.createOscillator();
  osc1.type = 'sawtooth';
  const osc2 = ctx.createOscillator();
  osc2.type = 'sawtooth';
  osc2.detune.value = 7; // slight detune for thickness

  // Low rumble sub-oscillator
  const sub = ctx.createOscillator();
  sub.type = 'sine';

  // ---- Turbo whoosh: filtered noise ----
  const bufferSize = ctx.sampleRate * duration;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const noiseData = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) noiseData[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;

  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = 'bandpass';
  noiseFilter.Q.value = 0.8;
  noiseFilter.frequency.setValueAtTime(400, now);

  const noiseGain = ctx.createGain();
  noiseGain.gain.setValueAtTime(0, now);

  // ---- Low-pass on the engine tone for realism ----
  const engineFilter = ctx.createBiquadFilter();
  engineFilter.type = 'lowpass';
  engineFilter.Q.value = 1.2;
  engineFilter.frequency.setValueAtTime(400, now);

  // ---- Wire it all up ----
  osc1.connect(engineFilter);
  osc2.connect(engineFilter);
  sub.connect(engineFilter);
  engineFilter.connect(masterGain);

  noise.connect(noiseFilter);
  noiseFilter.connect(noiseGain);
  noiseGain.connect(masterGain);

  // ---- RPM curve: idle -> redline -> off-throttle decay ----
  const idleHz = 45;    // ~1000 rpm equivalent tone
  const peakHz = 260;   // ~7500 rpm equivalent tone
  const climbEnd = now + duration * 0.55;
  const holdEnd = now + duration * 0.7;
  const decayEnd = now + duration;

  [osc1, osc2, sub].forEach((osc, i) => {
    const mult = i === 2 ? 0.5 : (i === 1 ? 1.5 : 1); // sub is an octave down, osc2 a fifth up
    osc.frequency.setValueAtTime(idleHz * mult, now);
    osc.frequency.linearRampToValueAtTime(peakHz * mult, climbEnd);
    osc.frequency.setValueAtTime(peakHz * mult, holdEnd);
    osc.frequency.exponentialRampToValueAtTime(idleHz * mult * 0.8, decayEnd);
  });

  engineFilter.frequency.linearRampToValueAtTime(3200, climbEnd);
  engineFilter.frequency.setValueAtTime(3200, holdEnd);
  engineFilter.frequency.exponentialRampToValueAtTime(500, decayEnd);

  noiseFilter.frequency.linearRampToValueAtTime(2500, climbEnd);
  noiseFilter.frequency.exponentialRampToValueAtTime(400, decayEnd);

  // ---- Volume envelope ----
  masterGain.gain.setValueAtTime(0, now);
  masterGain.gain.linearRampToValueAtTime(0.22, now + 0.08);
  masterGain.gain.linearRampToValueAtTime(0.32, climbEnd);
  masterGain.gain.setValueAtTime(0.32, holdEnd);
  masterGain.gain.exponentialRampToValueAtTime(0.001, decayEnd);

  noiseGain.gain.setValueAtTime(0, now);
  noiseGain.gain.linearRampToValueAtTime(0.06, climbEnd);
  noiseGain.gain.exponentialRampToValueAtTime(0.001, decayEnd);

  // ---- Start/stop ----
  [osc1, osc2, sub].forEach(osc => { osc.start(now); osc.stop(decayEnd + 0.1); });
  noise.start(now);
  noise.stop(decayEnd + 0.1);

  // ---- Drive the RPM display + bar in sync with the audio curve ----
  const rpmDisplay = document.getElementById('rpm-display-val');
  const rpmBar = document.getElementById('rpm-bar-fill');
  const idleRpm = 1000;
  const redlineRpm = 7500;
  const startTime = performance.now();
  const climbMs = (duration * 0.55) * 1000;
  const holdMs = (duration * 0.7) * 1000;
  const totalMs = duration * 1000;

  function animateRpm(t) {
    const elapsed = t - startTime;
    let rpm;
    if (elapsed < climbMs) {
      const p = elapsed / climbMs;
      rpm = idleRpm + (redlineRpm - idleRpm) * easeOutCubic(p);
    } else if (elapsed < holdMs) {
      rpm = redlineRpm;
    } else if (elapsed < totalMs) {
      const p = (elapsed - holdMs) / (totalMs - holdMs);
      rpm = redlineRpm - (redlineRpm - idleRpm) * p;
    } else {
      rpm = idleRpm;
    }

    if (rpmDisplay) rpmDisplay.textContent = Math.round(rpm).toLocaleString();
    if (rpmBar) rpmBar.style.width = `${Math.min(100, (rpm / redlineRpm) * 100)}%`;

    if (elapsed < totalMs) {
      requestAnimationFrame(animateRpm);
    } else {
      isRevving = false;
    }
  }
  requestAnimationFrame(animateRpm);
}

function easeOutCubic(x) {
  return 1 - Math.pow(1 - x, 3);
}

// Automatically attach event listeners on DOM load
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('rev-btn');
  if (btn) {
    btn.addEventListener('click', revEngineSound);
  }

  // Allow keyboard shortcut 'R' to rev engine
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'r' || e.key === 'R') && !['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) {
      revEngineSound();
    }
  });
});

