import { useEffect, useState } from 'react'
import { usePrefersReducedMotion } from '../hooks/useReducedMotion'

type Heart = { id: number; left: number; size: number; duration: number; glyph: string; delay: number }

const GLYPHS = ['\u{1F497}', '\u{1F496}', '\u{1F49E}', '\u2764\uFE0F', '\u{1F90D}']

export function FloatingHearts({ density = 14 }: { density?: number }) {
  const reduced = usePrefersReducedMotion()
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    if (reduced) return
    setHearts(
      Array.from({ length: density }, (_, id) => ({
        id,
        left: Math.random() * 100,
        size: 12 + Math.random() * 26,
        duration: 11 + Math.random() * 12,
        delay: Math.random() * 12,
        glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      })),
    )
  }, [density, reduced])

  if (reduced) return null

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute bottom-[-60px] opacity-70 will-change-transform"
          style={{
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animation: `float-up ${heart.duration}s linear ${heart.delay}s infinite`,
          }}
        >
          {heart.glyph}
        </span>
      ))}
      <style>{`
        @keyframes float-up {
          0% { transform: translate3d(0, 0, 0) rotate(0deg); opacity: 0; }
          8% { opacity: 0.75; }
          100% { transform: translate3d(0, -115vh, 0) rotate(360deg); opacity: 0; }
        }
      `}</style>
    </div>
  )
}
