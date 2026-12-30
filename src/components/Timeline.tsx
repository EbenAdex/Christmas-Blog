import { motion } from 'framer-motion'
import { Section } from './Section'
import { timeline } from '../data/content'

export function Timeline() {
  return (
    <Section id="story" eyebrow="how we got here" title="A very short history of us">
      <ol className="relative mx-auto max-w-2xl border-l border-rose/30 pl-6 sm:pl-10">
        {timeline.map((item, index) => (
          <motion.li
            key={item.title}
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
            className="relative mb-10 last:mb-0"
          >
            <span
              aria-hidden
              className="absolute top-1.5 -left-[31px] flex h-3.5 w-3.5 items-center justify-center rounded-full bg-rose shadow-[0_0_0_5px_rgba(255,77,121,0.18)] sm:-left-[47px]"
            />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-rose-soft uppercase">
              {item.when}
            </p>
            <h3 className="mt-2 font-display text-xl font-bold sm:text-2xl">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-cream/70 sm:text-base">{item.body}</p>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}
