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
import Demo2App from './demo2/Demo2App'
import Demo3App from './demo3/Demo3App'

export default function App() {
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase()
  const isDemo3 =
    path.includes('propuesta-3') ||
    path.includes('demo-3') ||
    hash.includes('propuesta-3')
  const isDemo2 =
    path.includes('propuesta-2') ||
    path.includes('demo-2') ||
    hash.includes('propuesta-2')

  if (isDemo3) {
    return <Demo3App />
  }

  if (isDemo2) {
    return <Demo2App />
  }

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
