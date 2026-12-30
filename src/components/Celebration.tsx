import { useEffect, useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import confetti from 'canvas-confetti'
import { her } from '../data/content'

const STORAGE_KEY = 'us:anniversary'

export function Celebration() {
  const [since] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return saved
    const now = new Date().toISOString()
    localStorage.setItem(STORAGE_KEY, now)
    return now
  })
  const [elapsed, setElapsed] = useState('')

  useEffect(() => {
    const tick = () => {
      const ms = Date.now() - new Date(since).getTime()
      const seconds = Math.floor(ms / 1000)
      const minutes = Math.floor(seconds / 60)
      const hours = Math.floor(minutes / 60)
      const days = Math.floor(hours / 24)
      setElapsed(
        `${days}d ${String(hours % 24).padStart(2, '0')}h ${String(minutes % 60).padStart(2, '0')}m ${String(seconds % 60).padStart(2, '0')}s`,
      )
    }
    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [since])

  useEffect(() => {
    const id = window.setInterval(() => {
      confetti({
        particleCount: 40,
        spread: 100,
        startVelocity: 30,
        origin: { x: Math.random(), y: -0.1 },
        colors: ['#ff4d79', '#ff90ad', '#d9a55c', '#ffffff'],
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [])

  const shareText = useMemo(
    () => `${her.name} said yes to being ${her.from}'s girlfriend \u{1F49E}`,
    [],
  )

  const share = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: 'She said yes', text: shareText, url: window.location.href })
        return
      } catch {
        // user dismissed the share sheet
      }
    }
    await navigator.clipboard.writeText(`${shareText} ${window.location.href}`)
  }

  return (
    <motion.section
      id="celebration"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 py-24 text-center"
    >
      <motion.div
        animate={{ scale: [1, 1.14, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
        className="text-6xl sm:text-7xl"
      >
        {'\u{1F49D}'}
      </motion.div>

      <h2 className="text-balance mt-6 max-w-3xl font-display text-[clamp(2.2rem,8vw,4.8rem)] leading-[1.05] font-black">
        She said yes.
      </h2>
      <p className="mt-5 max-w-lg text-base text-cream/75 sm:text-lg">
        {her.name}, you just made me the happiest person on this side of the
        internet. Officially, unapologetically, yours.
      </p>

      <div className="mt-10 w-full max-w-sm rounded-3xl bg-white/6 px-6 py-7 ring-1 ring-white/12">
        <p className="text-[11px] font-semibold tracking-[0.26em] text-rose-soft uppercase">
          together for
        </p>
        <p className="mt-3 font-display text-2xl font-bold tabular-nums sm:text-3xl">{elapsed}</p>
        <p className="mt-2 text-xs text-cream/50">and counting, from the second you said yes</p>
      </div>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <button
          onClick={share}
          className="cursor-pointer rounded-full bg-rose px-7 py-3 text-sm font-semibold text-white transition hover:brightness-110"
        >
          Share the news
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-cream/25 px-7 py-3 text-sm font-semibold transition hover:border-rose hover:text-rose-soft"
        >
          Tell {her.from} on WhatsApp
        </a>
      </div>

      <p className="mt-12 text-xs text-cream/40">
        Screenshot this page. It is legally binding. {'\u{1F60A}'}
      </p>
    </motion.section>
  )
}
