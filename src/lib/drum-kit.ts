export type Drum = "Hi-hat" | "Snare" | "Kick";
export type DrumKit = ReturnType<typeof createDrumKit>;

/** Three drum sounds made in the browser, so there are no audio files to download. */
export function createDrumKit() {
  const context = new AudioContext();
  const output = context.createGain();
  output.gain.value = 0.4;
  // The compressor holds back the loudest moments, when all three drums land together.
  output
    .connect(new DynamicsCompressorNode(context, { threshold: -12 }))
    .connect(context.destination);

  const noise = context.createBuffer(1, context.sampleRate * 0.3, context.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  /** Plays a source that starts at full volume and dies away. */
  const strike = (
    source: AudioScheduledSourceNode,
    at: number,
    volume: number,
    seconds: number,
    through?: AudioNode,
  ) => {
    const level = context.createGain();
    level.gain.setValueAtTime(volume, at);
    level.gain.exponentialRampToValueAtTime(0.001, at + seconds);
    (through ? source.connect(through) : source).connect(level).connect(output);
    source.start(at);
    source.stop(at + seconds);
  };

  const tone = (type: OscillatorType, from: number, to: number, at: number, glide: number) => {
    const oscillator = new OscillatorNode(context, { type });
    oscillator.frequency.setValueAtTime(from, at);
    oscillator.frequency.exponentialRampToValueAtTime(to, at + glide);
    return oscillator;
  };

  const hiss = () => new AudioBufferSourceNode(context, { buffer: noise });
  const brighter = (frequency: number) =>
    new BiquadFilterNode(context, { type: "highpass", frequency });

  const sounds: Record<Drum, (at: number) => void> = {
    "Hi-hat": (at) => strike(hiss(), at, 0.35, 0.06, brighter(7000)),
    Snare: (at) => {
      strike(hiss(), at, 0.6, 0.18, brighter(1500));
      strike(tone("triangle", 220, 160, at, 0.08), at, 0.5, 0.1);
    },
    Kick: (at) => strike(tone("sine", 160, 45, at, 0.12), at, 1, 0.32),
  };

  return {
    /** Seconds on the sound card's own clock, which keeps the beat steady. */
    now: () => context.currentTime,
    play: (drum: Drum, at = context.currentTime) => sounds[drum](at),
    wake: () => context.resume(),
    close: () => context.close(),
  };
}
