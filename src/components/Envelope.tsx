import { motion } from 'framer-motion'
import { her } from '../data/content'

export function Envelope({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-plum px-6"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.08 }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center">
        <motion.button
          onClick={onOpen}
          aria-label={`Open the letter for ${her.name}`}
          className="group relative mx-auto block cursor-pointer"
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[86px] leading-none sm:text-[120px]"
          >
            {'\u{1F48C}'}
          </motion.div>
        </motion.button>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
          className="mt-8 font-display text-3xl font-bold text-cream sm:text-5xl"
        >
          A letter for {her.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.7 }}
          className="mt-4 text-sm text-cream/60 sm:text-base"
        >
          Tap the envelope. There is a question at the end.
        </motion.p>

        <motion.button
          onClick={onOpen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 cursor-pointer rounded-full bg-rose px-8 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-10px_rgba(255,77,121,0.9)] transition hover:brightness-110 sm:text-base"
        >
          Open it {'\u{1F49D}'}
        </motion.button>
      </div>
    </motion.div>
  )
}
