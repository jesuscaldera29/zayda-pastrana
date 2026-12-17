import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShieldCheck, HeartHandshake, Sparkles, Plus, ArrowRight } from 'lucide-react'
import zaydaPortrait from '../assets/zayda-portrait.jpg'
import { FAQS } from '../data/psychologistData'
import { EASE_CALM } from '../utils/motion'

export default function ScreenSpecialist({ onNext }) {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="h-full w-full flex flex-col justify-center bg-[#F4F6F8] text-[#16222E] px-6 sm:px-12 lg:px-16 py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Portrait */}
        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-[340px] aspect-[3/4] rounded-3xl overflow-hidden shadow-xl border border-[#16222E]/10">
            <img
              src={zaydaPortrait}
              alt="Zayda Pastrana - Psicóloga"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#16222E]/85 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <p className="text-xl font-semibold">Zayda Pastrana</p>
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4A373] mt-0.5">
                Psicóloga · Atención Clínica
              </p>
            </div>
          </div>
        </div>

        {/* Right Philosophy + Compact FAQ */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#5C7A99]">
              Paso 04 · Tu especialista
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-semibold text-[#16222E]">
              Ética profesional con calidez humana
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#526273] leading-relaxed">
              Cada proceso terapéutico es único. Mi compromiso es ofrecerte un
              entorno estructurado, confidencial y empático donde puedas
              comprender tus emociones y avanzar hacia tu bienestar.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-white border border-[#16222E]/8">
              <ShieldCheck className="w-5 h-5 text-[#5C7A99] mb-2" />
              <p className="text-sm font-semibold">Confidencialidad</p>
              <p className="text-xs text-[#526273] mt-1">
                Reserva ética en cada sesión.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#16222E]/8">
              <HeartHandshake className="w-5 h-5 text-[#D4A373] mb-2" />
              <p className="text-sm font-semibold">Trato cercano</p>
              <p className="text-xs text-[#526273] mt-1">
                Escucha activa y libre de juicios.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-[#16222E]/8">
              <Sparkles className="w-5 h-5 text-[#5C7A99] mb-2" />
              <p className="text-sm font-semibold">A tu ritmo</p>
              <p className="text-xs text-[#526273] mt-1">
                Objetivos claros y realistas.
              </p>
            </div>
          </div>

          {/* Compact FAQ */}
          <div className="space-y-2">
            {FAQS.slice(0, 3).map((faq, idx) => {
              const isOpen = openFaq === idx
              return (
                <div
                  key={faq.question}
                  className="bg-white rounded-xl border border-[#16222E]/10 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-4 py-3 text-left flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#16222E]">
                      {faq.question}
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-[#5C7A99]"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: EASE_CALM }}
                        className="overflow-hidden"
                      >
                        <p className="px-4 pb-3.5 text-xs sm:text-sm text-[#526273] leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          <div>
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#16222E] text-white font-medium text-sm hover:bg-[#233446] transition-colors cursor-pointer"
            >
              <span>Continuar a solicitar cita</span>
              <ArrowRight className="w-4 h-4 text-[#D4A373]" />
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
