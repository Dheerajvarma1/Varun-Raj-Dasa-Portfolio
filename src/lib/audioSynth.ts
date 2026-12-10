// Lightweight zero-dependency Web Audio API synthesizer for interactive 3D Piano & Guitar

let sharedAudioCtx: AudioContext | null = null

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return null
    sharedAudioCtx = new AudioCtx()
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {})
  }
  return sharedAudioCtx
}

export function playPianoNote(frequency: number, duration = 1.15) {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime
  const master = ctx.createGain()
  master.gain.setValueAtTime(0.0001, now)
  master.gain.exponentialRampToValueAtTime(0.24, now + 0.015)
  master.gain.exponentialRampToValueAtTime(0.08, now + 0.25)
  master.gain.exponentialRampToValueAtTime(0.0001, now + duration)
  master.connect(ctx.destination)

  const osc1 = ctx.createOscillator()
  osc1.type = 'triangle'
  osc1.frequency.setValueAtTime(frequency, now)

  const osc2 = ctx.createOscillator()
  osc2.type = 'sine'
  osc2.frequency.setValueAtTime(frequency * 2, now)

  const harmonicGain = ctx.createGain()
  harmonicGain.gain.setValueAtTime(0.28, now)
  harmonicGain.gain.exponentialRampToValueAtTime(0.02, now + 0.35)

  osc1.connect(master)
  osc2.connect(harmonicGain)
  harmonicGain.connect(master)

  osc1.start(now)
  osc2.start(now)
  osc1.stop(now + duration + 0.05)
  osc2.stop(now + duration + 0.05)
}

export function playGuitarString(frequency: number, duration = 1.6) {
  const ctx = getAudioContext()
  if (!ctx) return

  const now = ctx.currentTime

  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.setValueAtTime(3400, now)
  filter.frequency.exponentialRampToValueAtTime(520, now + 0.75)
  filter.Q.setValueAtTime(2.2, now)

  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.26, now + 0.012)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

  filter.connect(gain)
  gain.connect(ctx.destination)

  const osc1 = ctx.createOscillator()
  osc1.type = 'sawtooth'
  osc1.frequency.setValueAtTime(frequency, now)

  const osc2 = ctx.createOscillator()
  osc2.type = 'triangle'
  osc2.frequency.setValueAtTime(frequency * 1.002, now) // subtle chorus body

  osc1.connect(filter)
  osc2.connect(filter)

  osc1.start(now)
  osc2.start(now)
  osc1.stop(now + duration + 0.05)
  osc2.stop(now + duration + 0.05)
}
