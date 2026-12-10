import { useCallback, useState } from 'react'
import type { InquiryPreset } from './components/form/InquiryForm'
import { Footer } from './components/layout/Footer'
import { Nav } from './components/layout/Nav'
import type { ServiceId } from './data/services'
import { About } from './sections/About'
import { Archive } from './sections/Archive'
import { Contact } from './sections/Contact'
import { Experience } from './sections/Experience'
import { Hero } from './sections/Hero'
import { Marquee } from './sections/Marquee'
import { Services } from './sections/Services'
import { Works } from './sections/Works'

export default function App() {
  const [preset, setPreset] = useState<InquiryPreset | null>(null)

  const handleEnquire = useCallback((serviceId: ServiceId | null) => {
    // A custom quote clears any service chosen earlier.
    setPreset({ service: serviceId ?? '', key: Date.now() })
  }, [])

  return (
    <>
      <a className="skip-link t-label" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Archive />
        <About />
        <Experience />
        <Marquee />
        <Works />
        <Services onEnquire={handleEnquire} />
        <Contact preset={preset} />
      </main>
      <Footer />
    </>
  )
}
