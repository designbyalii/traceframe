import { Header } from './sections/Header'
import { Hero } from './sections/Hero'
import { HowItWorks } from './sections/HowItWorks'
import { Features } from './sections/Features'
import { Stats } from './sections/Stats'
import { Testimonials } from './sections/Testimonials'
import { Pricing } from './sections/Pricing'
import { CallToAction } from './sections/CallToAction'
import { Footer } from './sections/Footer'

// The page, top to bottom. Each section lives in its own file in src/sections.
export default function App() {
  return (
    <div id="top">
      <Header />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <Stats />
        <Testimonials />
        <Pricing />
        <CallToAction />
      </main>
      <Footer />
    </div>
  )
}
