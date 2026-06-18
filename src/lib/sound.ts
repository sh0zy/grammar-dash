type SoundName = 'tap' | 'correct' | 'wrong' | 'next' | 'complete'

let audioContext: AudioContext | null = null
let masterGain: GainNode | null = null
let unlocked = false

function getAudioContext() {
  if (typeof window === 'undefined') return null

  const AudioCtor =
    window.AudioContext ||
    (window as typeof window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext

  if (!AudioCtor) return null

  if (!audioContext) {
    audioContext = new AudioCtor()
    masterGain = audioContext.createGain()
    masterGain.gain.value = 0.32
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

function unlockAudio() {
  const ctx = getAudioContext()
  if (!ctx) return

  const prime = () => {
    if (unlocked) return
    unlocked = true
    tone(ctx, ctx.currentTime + 0.001, 440, 0.012, 'sine', 0.001)
  }

  if (ctx.state === 'suspended') {
    void ctx.resume().then(prime).catch(() => {})
  } else {
    prime()
  }
}

function scheduleSound(ctx: AudioContext, name: SoundName) {
  const now = ctx.currentTime + 0.004

  switch (name) {
    case 'tap':
      tone(ctx, now, 420, 0.04, 'triangle', 0.75)
      tone(ctx, now + 0.018, 690, 0.055, 'sine', 0.52)
      break
    case 'correct':
      tone(ctx, now, 523.25, 0.085, 'triangle', 0.9)
      tone(ctx, now + 0.08, 659.25, 0.085, 'triangle', 0.86)
      tone(ctx, now + 0.16, 880, 0.16, 'sine', 0.78)
      break
    case 'wrong':
      slide(ctx, now, 220, 130.81, 0.2, 'sawtooth', 0.48)
      tone(ctx, now + 0.02, 98, 0.18, 'triangle', 0.36)
      break
    case 'next':
      slide(ctx, now, 360, 820, 0.12, 'sine', 0.55)
      tone(ctx, now + 0.065, 1040, 0.08, 'triangle', 0.38)
      break
    case 'complete':
      tone(ctx, now, 392, 0.1, 'triangle', 0.78)
      tone(ctx, now + 0.1, 523.25, 0.1, 'triangle', 0.84)
      tone(ctx, now + 0.2, 659.25, 0.1, 'triangle', 0.84)
      tone(ctx, now + 0.3, 1046.5, 0.25, 'sine', 0.72)
      break
  }
}

export function setupSoundUnlock() {
  if (typeof window === 'undefined') return () => {}

  const unlock = () => unlockAudio()
  const options: AddEventListenerOptions = { passive: true }

  window.addEventListener('pointerdown', unlock, options)
  window.addEventListener('touchstart', unlock, options)
  window.addEventListener('keydown', unlock)

  return () => {
    window.removeEventListener('pointerdown', unlock, options)
    window.removeEventListener('touchstart', unlock, options)
    window.removeEventListener('keydown', unlock)
  }
}

export function playSound(name: SoundName) {
  const ctx = getAudioContext()
  if (!ctx) return

  try {
    if (ctx.state === 'suspended') {
      void ctx.resume().then(() => scheduleSound(ctx, name)).catch(() => {})
      return
    }

    scheduleSound(ctx, name)
  } catch {
    // Audio can be blocked by browser policy; interaction should continue normally.
  }
}
