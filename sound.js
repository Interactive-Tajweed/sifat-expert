(() => {
  'use strict';

  const muteButton = document.getElementById('mute');
  const english = document.documentElement.lang === 'en';
  const muteKey = 'sifat-expert-muted';
  let muted = false;
  try { muted = localStorage.getItem(muteKey) === 'true'; } catch {}
  let context, master, noiseBuffer;

  function syncButtons() {
    if (muteButton) {
      const label = english ? 'Mute sound' : 'শব্দ বন্ধ';
      muteButton.setAttribute('aria-label', label);
      muteButton.setAttribute('aria-pressed', String(muted));
      muteButton.title = muted
        ? (english ? 'Turn sound on' : 'শব্দ চালু করুন')
        : (english ? 'Mute sound' : 'শব্দ বন্ধ করুন');
    }

  }

  function unlock() {
    if (muted || document.hidden) return;
    try {
      if (!context) {
        const AudioClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioClass) return;
        context = new AudioClass();
        master = context.createGain();
        master.gain.value = 0.27;
        master.connect(context.destination);
      }
      if (context.state !== 'running') context.resume().catch(() => {});
    } catch {}
  }

  function tone(shape, startHz, endHz, length, strength, delay = 0) {
    const now = context.currentTime + delay;
    const source = context.createOscillator();
    const envelope = context.createGain();
    source.type = shape;
    source.frequency.setValueAtTime(startHz, now);
    source.frequency.exponentialRampToValueAtTime(endHz, now + length);
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(strength, now + 0.01);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + length);
    source.connect(envelope).connect(master);
    source.start(now);
    source.stop(now + length);
    source.onended = () => { source.disconnect(); envelope.disconnect(); };
  }

  function whoosh() {
    const now = context.currentTime;
    const length = 0.19;
    if (!noiseBuffer) {
      noiseBuffer = context.createBuffer(1, Math.ceil(context.sampleRate * length), context.sampleRate);
      const samples = noiseBuffer.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const noise = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();
    noise.buffer = noiseBuffer;
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1600, now);
    filter.frequency.exponentialRampToValueAtTime(520, now + length);
    filter.Q.value = 0.7;
    envelope.gain.setValueAtTime(0.0001, now);
    envelope.gain.exponentialRampToValueAtTime(0.55, now + 0.04);
    envelope.gain.exponentialRampToValueAtTime(0.0001, now + length);
    noise.connect(filter).connect(envelope).connect(master);
    noise.start(now);
    noise.onended = () => { noise.disconnect(); filter.disconnect(); envelope.disconnect(); };
  }

  function effect(kind) {
    if (muted || document.hidden) return;
    unlock();
    if (!context || context.state !== 'running') return;
    if (kind === 'swipe') whoosh();
    if (kind === 'error') tone('triangle', 150, 68, 0.22, 0.72);
    if (kind === 'click') tone('sine', 660, 440, 0.065, 0.32);
    if (kind === 'match') {
      tone('sine', 600, 1050, 0.09, 0.54);
      tone('sine', 1180, 910, 0.20, 0.32, 0.055);
    }
  }

  muteButton?.addEventListener('click', () => {
    muted = !muted;
    try { localStorage.setItem(muteKey, String(muted)); } catch {}
    if (muted) {
      if (context) context.suspend().catch(() => {});
    } else {
      unlock();
      if (context) context.resume().then(() => effect('click')).catch(() => {});
    }
    syncButtons();
  });
  document.addEventListener('pointerdown', unlock, {capture: true, passive: true});
  document.addEventListener('keydown', unlock, {capture: true});
  document.addEventListener('click', event => {
    const button = event.target.closest?.('button, a, summary');
    if (button && button !== muteButton) effect('click');
  }, true);

  syncButtons();
  window.gameSound = {effect};
})();
