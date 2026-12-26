export interface WheelSounds {
  tick: () => void;
  win: () => void;
  close: () => void;
}

/** The wheel's sounds, made in the browser. Call it from a tap: phones refuse sound otherwise. */
export function createWheelSounds(): WheelSounds | null {
  if (typeof AudioContext === 'undefined') return null;
  const audio = new AudioContext();
  void audio.resume();

  function note(type: OscillatorType, frequency: number, delay: number, length: number, volume: number) {
    const at = audio.currentTime + delay;
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.type = type;
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    tone.connect(gain).connect(audio.destination);
    tone.start(at);
    tone.stop(at + length);
  }

  return {
    tick: () => note('square', 1150, 0, 0.035, 0.12),
    win: () => [523, 659, 784, 1047].forEach((pitch, index) => note('triangle', pitch, index * 0.11, 0.5, 0.28)),
    close: () => void audio.close(),
  };
}
