type SoundName = 'tap' | 'correct' | 'wrong' | 'next' | 'complete'

let audioContext: AudioContext | null = null
let masterGain: GainNode | null = null

function getAudioContext() {
  if (typeof window === 'undefined') return null

  const AudioCtor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

  if (!AudioCtor) return null

  if (!audioContext) {
    audioContext = new AudioCtor()
    masterGain = audioContext.createGain()
    masterGain.gain.value = 0.18
    masterGain.connect(audioContext.destination)
  }

  return audioContext
}

function tone(
  ctx: AudioContext,
  start: number,
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gain = 1,
) {
  if (!masterGain) return

  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  const attack = Math.min(0.014, duration * 0.35)

  osc.type = type
  osc.frequency.setValueAtTime(freq, start)

  env.gain.setValueAtTime(0, start)
  env.gain.linearRampToValueAtTime(gain, start + attack)
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration)

  osc.connect(env)
  env.connect(masterGain)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

function slide(
  ctx: AudioContext,
  start: number,
  from: number,
  to: number,
  duration: number,
  type: OscillatorType = 'sine',
  gain = 1,
) {
  if (!masterGain) return

  const osc = ctx.createOscillator()
  const env = ctx.createGain()

  osc.type = type
  osc.frequency.setValueAtTime(from, start)
  osc.frequency.exponentialRampToValueAtTime(to, start + duration)

  env.gain.setValueAtTime(gain, start)
  env.gain.exponentialRampToValueAtTime(0.0001, start + duration)

  osc.connect(env)
  env.connect(masterGain)
  osc.start(start)
  osc.stop(start + duration + 0.02)
}

export async function playSound(name: SoundName) {
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    if (ctx.state === 'suspended') {
      await ctx.resume()
    }

    const now = ctx.currentTime + 0.004

    switch (name) {
      case 'tap':
        tone(ctx, now, 420, 0.035, 'triangle', 0.55)
        tone(ctx, now + 0.018, 690, 0.045, 'sine', 0.35)
        break
      case 'correct':
        tone(ctx, now, 523.25, 0.075, 'triangle', 0.75)
        tone(ctx, now + 0.075, 659.25, 0.075, 'triangle', 0.72)
        tone(ctx, now + 0.15, 880, 0.14, 'sine', 0.62)
        break
      case 'wrong':
        slide(ctx, now, 196, 138.59, 0.16, 'sawtooth', 0.36)
        tone(ctx, now + 0.02, 92.5, 0.15, 'triangle', 0.28)
        break
      case 'next':
        slide(ctx, now, 360, 760, 0.1, 'sine', 0.38)
        tone(ctx, now + 0.055, 960, 0.07, 'triangle', 0.28)
        break
      case 'complete':
        tone(ctx, now, 392, 0.09, 'triangle', 0.65)
        tone(ctx, now + 0.09, 523.25, 0.09, 'triangle', 0.7)
        tone(ctx, now + 0.18, 659.25, 0.09, 'triangle', 0.7)
        tone(ctx, now + 0.27, 1046.5, 0.22, 'sine', 0.56)
        break
    }
  } catch {
    // Audio can be blocked by browser policy; interaction should continue normally.
  }
}
