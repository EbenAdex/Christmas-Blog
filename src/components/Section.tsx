import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  eyebrow?: string
  title?: string
  children: ReactNode
  className?: string
}

export function Section({ id, eyebrow, title, children, className = '' }: SectionProps) {
  return (
    <section id={id} className={`relative z-10 px-5 py-20 sm:px-8 sm:py-24 ${className}`}>
      <div className="mx-auto w-full max-w-5xl">
        {(eyebrow || title) && (
          <motion.header
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-10 text-center sm:mb-14"
          >
            {eyebrow && (
              <p className="mb-3 text-[11px] font-semibold tracking-[0.28em] text-rose-soft uppercase sm:text-xs">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-balance font-display text-3xl leading-tight font-bold sm:text-4xl md:text-5xl">
                {title}
              </h2>
            )}
          </motion.header>
        )}
        {children}
      </div>
    </section>
  )
}
