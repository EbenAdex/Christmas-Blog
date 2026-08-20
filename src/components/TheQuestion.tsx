import { useCallback, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { her } from '../data/content'

const TAUNTS = [
  'No',
  'Are you sure?',
  'Really sure?',
  'Think about it properly',
  'You are breaking my heart',
  'My mum already likes you',
  'This button is tired',
  'It is not even a real option',
]

export function TheQuestion({ onYes }: { onYes: () => void }) {
  const areaRef = useRef<HTMLDivElement>(null)
  const [dodges, setDodges] = useState(0)
  const [offset, setOffset] = useState<{ x: number; y: number } | null>(null)

  const dodge = useCallback(() => {
    const area = areaRef.current
    if (!area) return
    const bounds = area.getBoundingClientRect()
    const range = Math.min(bounds.width, 520) / 2
    setOffset({
      x: (Math.random() - 0.5) * range * 1.6,
      y: (Math.random() - 0.5) * Math.min(bounds.height, 220),
    })
    setDodges((count) => count + 1)
  }, [])

  const celebrate = () => {
    const shoot = (originX: number) =>
      confetti({
        particleCount: 90,
        spread: 78,
        startVelocity: 45,
        origin: { x: originX, y: 0.7 },
        colors: ['#ff4d79', '#ff90ad', '#d9a55c', '#ffffff', '#7ad0ff'],
      })
    shoot(0.2)
    shoot(0.8)
    setTimeout(() => shoot(0.5), 220)
    onYes()
  }

  const noLabel = TAUNTS[Math.min(dodges, TAUNTS.length - 1)]
  const yesScale = Math.min(1 + dodges * 0.12, 2.1)

  return (
    <section
      id="question"
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center"
    >
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-[11px] font-semibold tracking-[0.3em] text-rose-soft uppercase sm:text-xs"
      >
        okay, deep breath
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="text-balance mt-5 max-w-3xl font-display text-[clamp(2rem,7.5vw,4.4rem)] leading-[1.08] font-black"
      >
        {her.name}, will you be my girlfriend?
      </motion.h2>

      <p className="mt-5 max-w-md text-sm text-cream/65 sm:text-base">
        Not a date. Not a maybe. You and me, officially.
      </p>

      <div
        ref={areaRef}
        className="relative mt-12 flex w-full max-w-xl flex-wrap items-center justify-center gap-4 sm:gap-6"
        style={{ minHeight: 180 }}
      >
        <motion.button
          onClick={celebrate}
          animate={{ scale: yesScale }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="z-10 cursor-pointer rounded-full bg-gradient-to-br from-rose to-[#ff7a9c] px-9 py-4 text-base font-semibold text-white shadow-[0_18px_42px_-12px_rgba(255,77,121,0.95)] sm:px-12 sm:text-lg"
        >
          Yes {'\u{1F49E}'}
        </motion.button>

        <motion.button
          onMouseEnter={dodge}
          onFocus={dodge}
          onClick={(event) => {
            event.preventDefault()
            dodge()
          }}
          onTouchStart={(event) => {
            event.preventDefault()
            dodge()
          }}
          animate={{
            x: offset?.x ?? 0,
            y: offset?.y ?? 0,
            scale: Math.max(1 - dodges * 0.07, 0.45),
            rotate: dodges * 7,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="cursor-pointer rounded-full bg-white/90 px-7 py-4 text-sm font-semibold text-plum shadow-lg sm:text-base"
        >
          {noLabel}
        </motion.button>
      </div>

      {dodges > 2 && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 text-sm text-cream/50"
        >
          The other button believes in us. Just saying.
        </motion.p>
      )}
    </section>
  )
}
