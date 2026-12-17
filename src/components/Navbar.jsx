import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Calendar } from 'lucide-react'
import { EASE_CALM } from '../utils/motion'

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Sobre mí', href: '#sobre-mi' },
  { label: 'Preguntas', href: '#preguntas' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F7F4EF]/88 backdrop-blur-md border-b border-[#1F3A32]/10 py-3.5 shadow-[0_4px_24px_-12px_rgba(31,58,50,0.08)]'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#inicio"
          className="group flex flex-col leading-none focus:outline-none"
        >
          <span className="font-serif text-xl sm:text-2xl font-medium tracking-tight text-[#1F3A32] transition-colors group-hover:text-[#C67D5C]">
            Zayda Pastrana
          </span>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#5E6763] mt-1 font-medium">
            Psicología
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#1C2522]/80 hover:text-[#1F3A32] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#C67D5C] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center">
          <motion.a
            href="#agendar"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1F3A32] text-[#F7F4EF] text-sm font-medium hover:bg-[#2B4D43] transition-colors shadow-sm"
          >
            <Calendar className="w-4 h-4 text-[#C67D5C]" />
            <span>Solicitar cita</span>
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="md:hidden p-2 rounded-full text-[#1F3A32] hover:bg-[#1F3A32]/5 transition-colors"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_CALM }}
            className="md:hidden overflow-hidden bg-[#F7F4EF]/98 backdrop-blur-lg border-b border-[#1F3A32]/10"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  className="text-base font-medium text-[#1C2522] py-1.5 border-b border-[#1F3A32]/5"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#agendar"
                onClick={handleLinkClick}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#1F3A32] text-[#F7F4EF] text-sm font-medium"
              >
                <Calendar className="w-4 h-4 text-[#C67D5C]" />
                <span>Solicitar cita por WhatsApp</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
