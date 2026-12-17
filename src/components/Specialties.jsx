import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  HeartHandshake,
  Sparkles,
  CloudSun,
  Smile,
  Home,
  Compass,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react'
import { SPECIALTIES, buildWhatsAppUrl } from '../data/psychologistData'
import {
  EASE_CALM,
  VIEWPORT_CONFIG,
  fadeUp,
  staggerContainer,
  cardItem,
} from '../utils/motion'

const ICON_MAP = {
  pareja: HeartHandshake,
  jovenes: Sparkles,
  'depresion-ansiedad': CloudSun,
  infantil: Smile,
  familiar: Home,
  crecimiento: Compass,
}

export default function Specialties() {
  const [selectedId, setSelectedId] = useState(SPECIALTIES[0].id)
  const activeSpecialty =
    SPECIALTIES.find((item) => item.id === selectedId) || SPECIALTIES[0]

  return (
    <section id="especialidades" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="max-w-2xl mb-12 sm:mb-16"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-[#C67D5C] font-semibold">
            Áreas de atención
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1F3A32] leading-tight">
            ¿En qué te puedo acompañar hoy?
          </h2>
          <p className="mt-4 text-[#5E6763] text-base sm:text-lg leading-relaxed">
            Selecciona el área que más se acerque a tu momento actual para
            conocer cómo trabajamos y solicitar tu cita de forma directa.
          </p>
        </motion.div>

        {/* Interactive Layout: 6 Cards + Detail Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Grid of 6 Specialties */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={VIEWPORT_CONFIG}
            className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {SPECIALTIES.map((item) => {
              const Icon = ICON_MAP[item.id] || Compass
              const isSelected = item.id === selectedId

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  variants={cardItem}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedId(item.id)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden group ${
                    isSelected
                      ? 'bg-[#1F3A32] text-[#F7F4EF] border-[#1F3A32] shadow-[0_18px_40px_-15px_rgba(31,58,50,0.35)]'
                      : 'bg-white text-[#1C2522] border-[#1F3A32]/10 hover:border-[#C67D5C]/50 hover:shadow-[0_12px_30px_-15px_rgba(31,58,50,0.12)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                        isSelected
                          ? 'bg-[#F7F4EF]/12 text-[#C67D5C]'
                          : 'bg-[#F7F4EF] text-[#1F3A32] group-hover:bg-[#C67D5C]/12 group-hover:text-[#C67D5C]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-[11px] font-medium uppercase tracking-wider px-2.5 py-1 rounded-full transition-colors ${
                        isSelected
                          ? 'bg-[#C67D5C] text-white'
                          : 'bg-[#F7F4EF] text-[#5E6763]'
                      }`}
                    >
                      {isSelected ? 'Seleccionada' : 'Ver detalle'}
                    </span>
                  </div>

                  <h3
                    className={`mt-5 font-serif text-xl font-medium ${
                      isSelected ? 'text-[#F7F4EF]' : 'text-[#1F3A32]'
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p
                    className={`mt-1.5 text-sm leading-relaxed ${
                      isSelected ? 'text-[#F7F4EF]/80' : 'text-[#5E6763]'
                    }`}
                  >
                    {item.shortDesc}
                  </p>
                </motion.button>
              )
            })}
          </motion.div>

          {/* Sticky Detail Panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSpecialty.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: EASE_CALM }}
                className="bg-white rounded-3xl p-7 sm:p-9 border border-[#1F3A32]/12 shadow-[0_24px_60px_-24px_rgba(31,58,50,0.14)]"
              >
                <span className="inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#C67D5C]">
                  {activeSpecialty.tagline}
                </span>

                <h3 className="mt-2 font-serif text-2xl sm:text-3xl text-[#1F3A32]">
                  {activeSpecialty.title}
                </h3>

                <p className="mt-4 text-[#5E6763] text-sm sm:text-base leading-relaxed">
                  {activeSpecialty.fullDesc}
                </p>

                <div className="mt-6 pt-6 border-t border-[#1F3A32]/10">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1F3A32] mb-3.5">
                    ¿Qué trabajamos en este espacio?
                  </p>
                  <ul className="space-y-3">
                    {activeSpecialty.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-[#1C2522]/90"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#4A6B5D] shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.a
                  href={buildWhatsAppUrl(activeSpecialty.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#C67D5C] text-white font-medium text-sm sm:text-base hover:bg-[#B06A4B] transition-colors shadow-sm"
                >
                  <span>Consultar por {activeSpecialty.title}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </motion.a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
