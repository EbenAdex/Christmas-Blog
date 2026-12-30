import { motion } from 'framer-motion'
import { her } from '../data/content'

export function Hero() {
  return (
    <header className="relative z-10 flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="text-[11px] font-semibold tracking-[0.3em] text-rose-soft uppercase sm:text-xs"
      >
        {her.from} {'\u2192'} {her.name}
      </motion.p>

      <motion.h1
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15 }}
        className="text-balance mt-5 max-w-4xl font-display text-[clamp(2.4rem,9vw,5.5rem)] leading-[1.05] font-black"
      >
        Hey {her.shortName}, I made you
        <span className="block bg-gradient-to-r from-rose via-rose-soft to-gold bg-clip-text text-transparent">
          an entire website.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.5 }}
        className="text-balance mt-6 max-w-xl text-base text-cream/70 sm:text-lg"
      >
        Scroll slowly. There is a question waiting at the bottom, and I am
        genuinely nervous about it.
      </motion.p>

      <motion.a
        href="#story"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.9, delay: 0.8 }}
        className="mt-10 rounded-full border border-cream/25 px-7 py-3 text-sm font-semibold text-cream transition hover:border-rose hover:text-rose-soft"
      >
        Start here
      </motion.a>

      <motion.div
        aria-hidden
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 text-2xl"
      >
        {'\u2193'}
      </motion.div>
    </header>
  )
}
