import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Manifesto from './components/Manifesto'
import Specialties from './components/Specialties'
import Process from './components/Process'
import About from './components/About'
import AppointmentAssistant from './components/AppointmentAssistant'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import FloatingWhatsApp from './components/FloatingWhatsApp'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1C2522]">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <Manifesto />
          <Specialties />
          <Process />
          <About />
          <AppointmentAssistant />
          <FAQ />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  )
}
