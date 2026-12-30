import { useState } from 'react'
import { motion } from 'framer-motion'
import { Section } from './Section'
import { reasons } from '../data/content'

export function Reasons() {
  const [flipped, setFlipped] = useState<Record<number, boolean>>({})

  return (
    <Section
      id="reasons"
      eyebrow="the receipts"
      title="Reasons, and there are more than these"
    >
      <p className="mx-auto mb-10 max-w-md text-center text-sm text-cream/60">
        Tap a card to turn it over.
      </p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => {
          const isFlipped = Boolean(flipped[index])
          return (
            <motion.button
              key={reason.title}
              type="button"
              onClick={() => setFlipped((prev) => ({ ...prev, [index]: !prev[index] }))}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
              className="h-44 cursor-pointer [perspective:1200px] focus:outline-none"
              aria-pressed={isFlipped}
              aria-label={reason.title}
            >
              <div
                className="relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]"
                style={{ transform: isFlipped ? 'rotateY(180deg)' : 'none' }}
              >
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 rounded-3xl bg-white/6 ring-1 ring-white/12 [backface-visibility:hidden]">
                  <span className="text-4xl">{reason.emoji}</span>
                  <span className="font-display text-xl font-bold">{reason.title}</span>
                </div>
                <div className="absolute inset-0 flex items-center justify-center rounded-3xl bg-gradient-to-br from-rose to-[#b3264a] p-6 text-center text-sm leading-relaxed text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  {reason.body}
                </div>
              </div>
            </motion.button>
          )
        })}
      </div>
    </Section>
  )
}
