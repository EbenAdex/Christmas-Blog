import { useCallback, useEffect, useRef, useState } from 'react'

/**
 * A tiny generated lullaby. No audio files, no licensing, no autoplay
 * violations: the whole graph is created on the first user gesture.
 */
const MELODY = [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880.0, 783.99]

export function MusicToggle() {
  const contextRef = useRef<AudioContext | null>(null)
  const timerRef = useRef<number | null>(null)
  const [playing, setPlaying] = useState(false)

  const stop = useCallback(() => {
    if (timerRef.current) window.clearInterval(timerRef.current)
    timerRef.current = null
    void contextRef.current?.suspend()
    setPlaying(false)
  }, [])

  useEffect(() => stop, [stop])

  const start = async () => {
    if (!contextRef.current) contextRef.current = new AudioContext()
    const context = contextRef.current
    await context.resume()

    let step = 0
    const playNote = () => {
      const now = context.currentTime
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = MELODY[step % MELODY.length]
      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(0.09, now + 0.08)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.1)
      oscillator.connect(gain).connect(context.destination)
      oscillator.start(now)
      oscillator.stop(now + 1.2)
      step += 1
    }

    playNote()
    timerRef.current = window.setInterval(playNote, 620)
    setPlaying(true)
  }

  return (
    <button
      onClick={() => (playing ? stop() : void start())}
      aria-pressed={playing}
      aria-label={playing ? 'Turn the music off' : 'Turn the music on'}
      className="fixed top-4 right-4 z-40 cursor-pointer rounded-full bg-white/10 px-4 py-2 text-sm backdrop-blur-md ring-1 ring-white/15 transition hover:bg-white/20 sm:top-6 sm:right-6"
    >
      {playing ? '\u{1F50A} music on' : '\u{1F507} music off'}
    </button>
  )
}
