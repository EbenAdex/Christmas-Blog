import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Section } from './Section'
import { photos } from '../data/content'

export function Gallery() {
  const [active, setActive] = useState<number | null>(null)

  const close = useCallback(() => setActive(null), [])
  const step = useCallback((delta: number) => {
    setActive((current) => (current === null ? current : (current + delta + photos.length) % photos.length))
  }, [])

  useEffect(() => {
    if (active === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [active, close, step])

  return (
    <Section id="gallery" eyebrow="exhibit a" title="Evidence that you are, in fact, art">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5">
        {photos.map((photo, index) => (
          <motion.button
            key={`${photo.caption}-${index}`}
            onClick={() => setActive(index)}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
            whileHover={{ y: -6 }}
            className="group relative cursor-pointer overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 focus:ring-2 focus:ring-rose focus:outline-none"
            aria-label={`Open photo: ${photo.caption}`}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              loading="lazy"
              className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum/90 to-transparent p-3 text-left text-[11px] leading-snug font-medium text-cream sm:p-4 sm:text-sm">
              {photo.caption}
            </span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum/95 p-4 backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label={photos[active].caption}
          >
            <motion.figure
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 220, damping: 24 }}
              className="max-h-full w-full max-w-md"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={photos[active].src}
                alt={photos[active].alt}
                className="max-h-[70svh] w-full rounded-3xl object-contain"
              />
              <figcaption className="mt-4 text-center font-display text-lg text-cream sm:text-xl">
                {photos[active].caption}
              </figcaption>
              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  onClick={() => step(-1)}
                  className="cursor-pointer rounded-full border border-cream/25 px-5 py-2 text-sm transition hover:border-rose"
                >
                  Prev
                </button>
                <button
                  onClick={close}
                  className="cursor-pointer rounded-full bg-rose px-6 py-2 text-sm font-semibold text-white transition hover:brightness-110"
                >
                  Close
                </button>
                <button
                  onClick={() => step(1)}
                  className="cursor-pointer rounded-full border border-cream/25 px-5 py-2 text-sm transition hover:border-rose"
                >
                  Next
                </button>
              </div>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
