export interface GuitarStringDef {
  index: number
  name: string
  freq: number
  thickness: number
}

export const GUITAR_STRINGS: GuitarStringDef[] = [
  { index: 0, name: 'E2', freq: 82.41, thickness: 0.011 },
  { index: 1, name: 'A2', freq: 110.0, thickness: 0.0095 },
  { index: 2, name: 'D3', freq: 146.83, thickness: 0.0085 },
  { index: 3, name: 'G3', freq: 196.0, thickness: 0.0075 },
  { index: 4, name: 'B3', freq: 246.94, thickness: 0.0065 },
  { index: 5, name: 'E4', freq: 329.63, thickness: 0.0055 },
]

export interface PianoKeyDef {
  note: string
  freq: number
  isBlack: boolean
  hotkey: string
  x: number
}

export const WHITE_NOTES: { note: string; freq: number; hotkey: string }[] = [
  { note: 'C4', freq: 261.63, hotkey: 'A' },
  { note: 'D4', freq: 293.66, hotkey: 'S' },
  { note: 'E4', freq: 329.63, hotkey: 'D' },
  { note: 'F4', freq: 349.23, hotkey: 'F' },
  { note: 'G4', freq: 392.0, hotkey: 'G' },
  { note: 'A4', freq: 440.0, hotkey: 'H' },
  { note: 'B4', freq: 493.88, hotkey: 'J' },
  { note: 'C5', freq: 523.25, hotkey: 'K' },
  { note: 'D5', freq: 587.33, hotkey: 'L' },
  { note: 'E5', freq: 659.25, hotkey: ';' },
]

const BLACK_NOTES: { afterWhiteIndex: number; note: string; freq: number; hotkey: string }[] = [
  { afterWhiteIndex: 0, note: 'C#4', freq: 277.18, hotkey: 'W' },
  { afterWhiteIndex: 1, note: 'D#4', freq: 311.13, hotkey: 'E' },
  { afterWhiteIndex: 3, note: 'F#4', freq: 369.99, hotkey: 'T' },
  { afterWhiteIndex: 4, note: 'G#4', freq: 415.3, hotkey: 'Y' },
  { afterWhiteIndex: 5, note: 'A#4', freq: 466.16, hotkey: 'U' },
  { afterWhiteIndex: 7, note: 'C#5', freq: 554.37, hotkey: 'O' },
  { afterWhiteIndex: 8, note: 'D#5', freq: 622.25, hotkey: 'P' },
]

export const PIANO_KEY_STEP = 0.42
const START_X = -((WHITE_NOTES.length - 1) * PIANO_KEY_STEP) / 2

export const PIANO_KEYS: PianoKeyDef[] = [
  ...WHITE_NOTES.map((w, idx) => ({
    note: w.note,
    freq: w.freq,
    isBlack: false,
    hotkey: w.hotkey,
    x: START_X + idx * PIANO_KEY_STEP,
  })),
  ...BLACK_NOTES.map((b) => ({
    note: b.note,
    freq: b.freq,
    isBlack: true,
    hotkey: b.hotkey,
    x: START_X + (b.afterWhiteIndex + 0.5) * PIANO_KEY_STEP,
  })),
]
