import { useState } from 'react'
import { Loader, Navbar, ScrollProgress, CursorGlow } from './components/Shell'
import { Home, About, WhatWeDo, Journey, Contact, ElectricLogoSection } from './components/Sections'

export default function App() {
  const [ready, setReady] = useState(false)
  return (
    <>
      {!ready && <Loader onDone={() => setReady(true)} />}
      <ScrollProgress />
      <CursorGlow />
      <Navbar />
      <main>
        <Home />
        <About />
        <WhatWeDo />
        <Journey />
        <Contact />
        <ElectricLogoSection />
      </main>
    </>
  )
}
