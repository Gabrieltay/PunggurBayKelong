import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/sections/Hero'
import { About } from '@/components/sections/About'
import { Gallery } from '@/components/sections/Gallery'
import { Facilities } from '@/components/sections/Facilities'
import { Pricing } from '@/components/sections/Pricing'
import { Location } from '@/components/sections/Location'
import { Contact } from '@/components/sections/Contact'

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Facilities />
        <Pricing />
        <Location />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
