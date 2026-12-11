const feedback = (() => {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const master = document.querySelector('#sound-master');
  const voiceButton = document.querySelector('#narration');
  const voiceTrack = document.querySelector('#narration-track');
  const voiceStatus = document.querySelector('#narration-status');
  const controls = document.querySelectorAll('[data-volume]');
  const music = new Audio('audio/score.wav');
  const voice = new Audio();
  const voiceTracks = {intro:[1],life:[2,3,5,6],books:[7,8,11,13]};
  const effects = {
    book: new Audio('audio/page-turn.m4a'),
    film: new Audio('audio/landscape.wav'),
    scene: new Audio('audio/landscape.wav'),
    open: new Audio('audio/soft-open.m4a'),
    close: new Audio('audio/soft-close.m4a')
  };
  const levels = {music:58,voice:75,effects:38};
  const trim = {book:.28,film:.36,scene:.56,open:.32,close:.3};
  const key = 'aitmatov-audio-v1';
  let enabled = false;
  let foreground = !document.hidden;
  let mediaFocus = false;
  let musicAllowed = true;
  let unlocked = false;
  let context;
  let effectsBus;
  let lastEffect = 0;
  let lastSample;
  let lastPress;
  let resumeVoice = false;
  let voiceRequested = false;
  let voiceState = '';
  let voicePart = 0;
  let voiceAttempt = 0;

  music.loop = true;
  for (const track of [music,voice,...Object.values(effects)]) track.preload = 'none';

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    enabled = saved?.enabled === true;
    musicAllowed = saved?.musicAllowed !== false;
    for (const channel of Object.keys(levels)) {
      const value = saved?.levels?.[channel];
      if (channel === 'music' && value === 28 && saved?.mixVersion !== 2) continue;
      if (typeof value === 'number' && value >= 0 && value <= 100) levels[channel] = value;
    }
    if (Object.hasOwn(voiceTracks,saved?.voiceTrack)) voiceTrack.value = saved.voiceTrack;
  } catch {}

  function save() {
    try { localStorage.setItem(key, JSON.stringify({enabled,levels,musicAllowed,mixVersion:2,voiceTrack:voiceTrack.value})); } catch {}
  }

  function play(track) {
    return track.play().then(() => true, () => false);
  }

  function updateBus() {
    if (!effectsBus) return;
    const now = context.currentTime;
    effectsBus.gain.cancelScheduledValues(now);
    effectsBus.gain.setTargetAtTime(enabled && foreground ? levels.effects / 100 : 0, now, .027);
  }

  function updateMix() {
    const target = levels.music / 100 * (voiceRequested ? .23 : .94);
    if (window.gsap && !music.paused) {
      gsap.to(music,{volume:target,duration:.24,overwrite:true,ease:'sine.out'});
    } else music.volume = target;
    voice.volume = levels.voice / 100;
    for (const [name,track] of Object.entries(effects)) track.volume = levels.effects / 100 * trim[name];
    updateBus();
  }

  function syncMusic() {
    if (enabled && unlocked && foreground && levels.music > 0 && musicAllowed && !mediaFocus) {
      if (music.paused) {
        music.volume = 0;
        void play(music).then(updateMix);
      }
    } else music.pause();
  }

  function updateVoiceButton() {
    voiceButton.setAttribute('aria-pressed', String(voiceRequested));
    voiceButton.textContent = locale.get(voiceRequested ? 'pause' : 'listen');
    const count = voiceTracks[voiceTrack.value].length;
    const part = voiceState === 'voicePlaying' && count > 1 ? ' · ' + (voicePart + 1) + ' / ' + count : '';
    voiceStatus.textContent = voiceState ? locale.get(voiceState) + part : '';
    updateMix();
  }

  function pauseNarration(state = 'voicePaused') {
    voiceAttempt++;
    voiceRequested = false;
    voiceState = state;
    voice.pause();
    updateVoiceButton();
  }

  async function playNarration() {
    const attempt = ++voiceAttempt;
    voiceRequested = true;
    voiceState = 'voiceLoading';
    updateVoiceButton();
    const clip = voiceTracks[voiceTrack.value][voicePart];
    const source = new URL('audio/slides/slide-' + String(clip).padStart(2,'0') + '.mp3',document.baseURI).href;
    if (voice.src !== source) voice.src = source;
    const started = await play(voice);
    if (attempt !== voiceAttempt) return;
    if (!started) {
      pauseNarration('voiceError');
      return;
    }
    voiceState = 'voicePlaying';
    updateVoiceButton();
  }

  function updateMaster() {
    master.setAttribute('aria-pressed',String(enabled));
    master.textContent = locale.get(enabled ? 'soundOff' : 'soundOn');
    updateMix();
    syncMusic();
  }

  function unlock() {
    unlocked = true;
    if (context?.state === 'suspended') void context.resume().catch(() => {});
  }

  function getContext() {
    if (context) return context;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return null;
    try {
      context = new AudioContext();
      effectsBus = context.createGain();
      effectsBus.connect(context.destination);
      updateBus();
      void context.resume().catch(() => {});
      return context;
    } catch { return null; }
  }

  function tap() {
    const ctx = getContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const tone = ctx.createOscillator();
    const envelope = ctx.createGain();
    tone.type = 'sine';
    tone.frequency.setValueAtTime(530,now);
    tone.frequency.exponentialRampToValueAtTime(310,now+.055);
    envelope.gain.setValueAtTime(.001,now);
    envelope.gain.linearRampToValueAtTime(.085,now+.008);
    envelope.gain.exponentialRampToValueAtTime(.001,now+.07);
    tone.connect(envelope).connect(effectsBus);
    tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
    tone.start(now);
    tone.stop(now+.075);
  }

  function cue(name='tap') {
    if (!enabled || !unlocked || !foreground || levels.effects === 0) return;
    const now = performance.now();
    if (now-lastEffect < 75 && name === 'tap') return;
    lastEffect = now;
    const sample = effects[name];
    if (!sample) {
      tap();
      return;
    }
    lastSample?.pause();
    lastSample = sample;
    sample.currentTime = 0;
    void play(sample);
  }

  function animate(element, from, options) {
    if (!element || motion.matches) return;
    if (window.gsap) gsap.fromTo(element,from,{...options,overwrite:'auto'});
    else {
      const {duration,clearProps, ...end} = options;
      const frames = [from,end].map(({scale=1,y=0,opacity=1}) => ({transform:'translateY('+y+'px) scale('+scale+')',opacity}));
      element.animate(frames,{duration:duration*1000,easing:'cubic-bezier(.22,.75,.25,1)'});
    }
  }

  master.addEventListener('click',() => {
    unlock();
    enabled = !enabled;
    if (!enabled) {
      if (voiceRequested) pauseNarration();
      lastSample?.pause();
      resumeVoice = false;
    }
    updateMaster();
    save();
    cue();
  });
  const musicButton = document.querySelector('#media-music');
  function updateMusicButton() {
    const playing = !music.paused;
    musicButton.setAttribute('aria-pressed',String(playing));
    musicButton.textContent = locale.get(playing ? 'pauseMusic' : 'playMusic');
  }
  for (const event of ['play','pause']) music.addEventListener(event,updateMusicButton);
  musicButton.addEventListener('click',() => {
    unlock();
    if (levels.music === 0) {
      document.querySelector('.sound-settings').open = true;
      document.querySelector('[data-volume="music"]').focus();
      return;
    }
    musicAllowed = music.paused;
    if (musicAllowed) {
      enabled = true;
      if (mediaFocus) document.dispatchEvent(new Event('closepresentation'));
    }
    updateMaster();
    save();
  });
  voiceButton.addEventListener('click',() => {
    unlock();
    if (voiceRequested) {
      pauseNarration();
      return;
    }
    if (levels.voice === 0) {
      voiceState = 'voiceMuted';
      updateVoiceButton();
      document.querySelector('.sound-settings').open = true;
      document.querySelector('[data-volume="voice"]').focus();
      return;
    }
    if (mediaFocus) document.dispatchEvent(new Event('closepresentation'));
    if (voiceState === 'voiceEnded') {
      voicePart = 0;
      if (voice.ended) voice.currentTime = 0;
    }
    void playNarration();
  });
  voiceTrack.addEventListener('change',() => {
    const continuePlaying = voiceRequested;
    pauseNarration('');
    voice.removeAttribute('src');
    voice.load();
    voicePart = 0;
    save();
    if (continuePlaying) void playNarration();
  });
  voice.addEventListener('ended',() => {
    if (voicePart + 1 === voiceTracks[voiceTrack.value].length) {
      pauseNarration('voiceEnded');
      return;
    }
    voicePart++;
    void playNarration();
  });

  controls.forEach((input) => {
    const channel = input.dataset.volume;
    input.value = levels[channel];
    input.addEventListener('input',() => {
      levels[channel] = Number(input.value);
      updateMix();
      syncMusic();
    });
    input.addEventListener('change',() => {
      save();
      if (channel === 'effects') cue();
    });
  });

  document.addEventListener('visibilitychange',() => {
    foreground = !document.hidden;
    if (!foreground) {
      resumeVoice = voiceRequested;
      if (voiceRequested) pauseNarration();
      lastSample?.pause();
    } else if (resumeVoice) {
      resumeVoice = false;
      void playNarration();
    }
    updateMix();
    syncMusic();
  });

  const customCue = '.card,.arrow,.index-button,.catalog-list button,.game-answer,.close,.scene-toggle,[data-scene-index],#sound-master,#narration';
  document.addEventListener('click',(event) => {
    const action = event.target.closest('button,a[href],summary');
    if (!action || !event.isTrusted) return;
    if (!unlocked) { unlock(); syncMusic(); }
    if (!action.matches(customCue)) cue();
    if (!action.matches('.card')) {
      if (lastPress && window.gsap) gsap.set(lastPress,{clearProps:'scale'});
      lastPress = action;
      animate(action,{scale:.96},{scale:1,duration:.22,ease:'power2.out',clearProps:'scale'});
    }
  },true);
  document.addEventListener('keydown',(event) => {
    if (!unlocked && event.isTrusted && ['Enter',' ','ArrowLeft','ArrowRight'].includes(event.key)) {
      unlock();
      syncMusic();
    }
  },true);
  document.addEventListener('pointerdown',(event) => {
    if (!unlocked && event.isTrusted) { unlock(); syncMusic(); }
  },true);

  document.addEventListener('languagechange', () => {
    updateMaster();
    updateVoiceButton();
    updateMusicButton();
  });
  updateMaster();
  updateVoiceButton();
  updateMusicButton();
  function setMediaFocus(active) {
    mediaFocus = active;
    if (active && voiceRequested) pauseNarration();
    syncMusic();
  }
  return {cue,animate,setMediaFocus};
})();
