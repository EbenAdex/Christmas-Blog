import { motion } from 'framer-motion'
import { Section } from './Section'
import { promises } from '../data/content'

export function Promises() {
  return (
    <Section id="promises" eyebrow="the fine print" title="What you would be signing up for">
      <ul className="mx-auto grid max-w-3xl gap-3">
        {promises.map((promise, index) => (
          <motion.li
            key={promise}
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="flex items-start gap-3 rounded-2xl bg-white/6 px-5 py-4 text-sm ring-1 ring-white/10 sm:text-base"
          >
            <span aria-hidden className="text-rose-soft">
              {'\u2713'}
            </span>
            <span className="text-cream/85">{promise}</span>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}
