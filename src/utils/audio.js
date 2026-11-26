// Audio Player: Plays birthday-song.mp3 with seamless Web Audio synth fallback
let bgAudio = null;
let audioCtx = null;
let masterGain = null;
let isPlaying = false;
let intervalId = null;

const CHORDS = [
  [261.63, 329.63, 392.00, 493.88], // C E G B
  [220.00, 261.63, 329.63, 392.00], // A C E G
  [174.61, 220.00, 261.63, 349.23], // F A C F
  [196.00, 246.94, 293.66, 392.00], // G B D G
];

let chordStep = 0;

function playSynthNote(freq, startTime, duration, vol) {
  if (!audioCtx || !masterGain) return;
  try {
    const osc = audioCtx.createOscillator();
    const noteGain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    noteGain.gain.setValueAtTime(0, startTime);
    noteGain.gain.linearRampToValueAtTime(vol, startTime + 0.05);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, startTime + duration);

    osc.connect(noteGain);
    noteGain.connect(masterGain);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.1);
  } catch (e) {}
}

function playChordArpeggio() {
  if (!audioCtx || !isPlaying) return;
  const now = audioCtx.currentTime + 0.05;
  const currentChord = CHORDS[chordStep % CHORDS.length];
  chordStep++;

  playSynthNote(currentChord[0] / 2, now, 5.0, 0.4);
  currentChord.forEach((freq, idx) => {
    playSynthNote(freq, now + idx * 0.65, 3.2, 0.22);
    playSynthNote(freq * 2, now + idx * 0.65 + 2.4, 2.6, 0.12);
  });
}

function startSynthFallback() {
  if (audioCtx) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0.001, audioCtx.currentTime);
    masterGain.gain.linearRampToValueAtTime(0.18, audioCtx.currentTime + 3);

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, audioCtx.currentTime);

    const delay = audioCtx.createDelay(1.0);
    delay.delayTime.setValueAtTime(0.42, audioCtx.currentTime);
    const feedback = audioCtx.createGain();
    feedback.gain.setValueAtTime(0.35, audioCtx.currentTime);

    delay.connect(feedback);
    feedback.connect(delay);

    masterGain.connect(filter);
    filter.connect(audioCtx.destination);
    filter.connect(delay);
    delay.connect(audioCtx.destination);

    playChordArpeggio();
    intervalId = setInterval(playChordArpeggio, 5200);
  } catch (e) {}
}

export function initMusic() {
  if (isPlaying) return;
  isPlaying = true;

  try {
    if (!bgAudio) {
      bgAudio = new Audio('./birthday-song.mp3');
      bgAudio.loop = true;
      bgAudio.volume = 0.55;
    }
    const playPromise = bgAudio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.log("Audio file play blocked or failed, using synth fallback:", err);
        startSynthFallback();
      });
    }
  } catch (e) {
    startSynthFallback();
  }
}

export function toggleMusic() {
  if (!isPlaying) {
    initMusic();
    return true;
  }

  // Currently playing -> pause
  isPlaying = false;
  if (bgAudio) {
    try { bgAudio.pause(); } catch (e) {}
  }
  if (masterGain && audioCtx) {
    masterGain.gain.setTargetAtTime(0.0001, audioCtx.currentTime, 0.2);
  }
  return false;
}

export function isMusicPlaying() {
  return isPlaying;
}
