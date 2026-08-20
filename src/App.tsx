import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { FloatingHearts } from './components/FloatingHearts'
import { Envelope } from './components/Envelope'
import { Hero } from './components/Hero'
import { Timeline } from './components/Timeline'
import { Gallery } from './components/Gallery'
import { Reasons } from './components/Reasons'
import { LoveMeter } from './components/LoveMeter'
import { Promises } from './components/Promises'
import { TheQuestion } from './components/TheQuestion'
import { Celebration } from './components/Celebration'
import { MusicToggle } from './components/MusicToggle'
import { her } from './data/content'

export default function App() {
  const [opened, setOpened] = useState(false)
  const [saidYes, setSaidYes] = useState(false)

  useEffect(() => {
    document.body.style.overflow = opened ? '' : 'hidden'
  }, [opened])

  useEffect(() => {
    if (!saidYes) return
    document
      .getElementById('celebration')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [saidYes])

  return (
    <div className="relative min-h-[100svh] bg-[radial-gradient(120%_90%_at_50%_0%,#4a1230_0%,#2b0a1d_55%,#190612_100%)]">
      <FloatingHearts />
      <AnimatePresence>
        {!opened && <Envelope key="envelope" onOpen={() => setOpened(true)} />}
      </AnimatePresence>

      {opened && (
        <>
          <MusicToggle />
          <main>
            <Hero />
            <Timeline />
            <Gallery />
            <Reasons />
            <LoveMeter />
            <Promises />
            {saidYes ? <Celebration /> : <TheQuestion onYes={() => setSaidYes(true)} />}
          </main>
          <footer className="relative z-10 px-5 pb-10 text-center text-xs text-cream/40">
            Built by hand, at night, for {her.name}. {'\u{1F5A4}'}
          </footer>
        </>
      )}
    </div>
  )
}
