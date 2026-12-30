import { useState } from 'react'
import { Section } from './Section'
import { her } from '../data/content'

export function LoveMeter() {
  const [value, setValue] = useState(72)
  const capped = value >= 100

  return (
    <Section id="meter" eyebrow="a quick calibration" title="How much do you like me? Be honest.">
      <div className="mx-auto max-w-xl rounded-3xl bg-white/6 p-6 ring-1 ring-white/12 sm:p-9">
        <input
          type="range"
          min={0}
          max={100}
          value={value}
          onChange={(event) => setValue(Number(event.target.value))}
          aria-label="How much do you like me"
          className="h-2 w-full cursor-pointer appearance-none rounded-full bg-cream/20 accent-rose"
        />
        <div className="mt-6 text-center">
          <p className="font-display text-4xl font-black text-rose-soft sm:text-6xl">
            {capped ? '\u221E' : `${value}%`}
          </p>
          <p className="mt-3 text-sm text-cream/70 sm:text-base">
            {value < 25 && 'Ouch. I can work with this. I will work with this.'}
            {value >= 25 && value < 60 && 'Okay, there is something here. I felt it too.'}
            {value >= 60 && value < 90 && `Now we are talking, ${her.shortName}.`}
            {value >= 90 && !capped && 'Careful, I am getting hopeful.'}
            {capped && 'The slider broke. Honestly, same.'}
          </p>
        </div>
      </div>
    </Section>
  )
}
