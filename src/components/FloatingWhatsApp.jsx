import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import { buildWhatsAppUrl } from '../data/psychologistData'
import { EASE_CALM } from '../utils/motion'

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.a
          href={buildWhatsAppUrl(
            'Hola Zayda, me gustaría solicitar información para agendar una cita.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Solicitar cita por WhatsApp"
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.35, ease: EASE_CALM }}
          className="fixed bottom-5 right-5 sm:bottom-7 sm:right-7 z-40 inline-flex items-center gap-2.5 px-5 py-3.5 rounded-full bg-[#1F3A32] text-[#F7F4EF] shadow-[0_14px_34px_-8px_rgba(31,58,50,0.5)] border border-[#F7F4EF]/15 hover:bg-[#2B4D43] transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-[#C67D5C]" />
          <span className="text-sm font-medium hidden sm:inline">
            Solicitar cita
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  )
}
