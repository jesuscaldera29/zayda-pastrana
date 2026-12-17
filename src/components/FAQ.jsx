import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { FAQS } from '../data/psychologistData'
import { EASE_CALM, VIEWPORT_CONFIG, fadeUp } from '../utils/motion'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="preguntas" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-[#C67D5C] font-semibold">
            Claridad ante todo
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1F3A32]">
            Preguntas frecuentes
          </h2>
        </motion.div>

        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={item.question}
                className="bg-white rounded-2xl border border-[#1F3A32]/10 overflow-hidden transition-colors hover:border-[#1F3A32]/25"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-serif text-lg sm:text-xl text-[#1F3A32]">
                    {item.question}
                  </span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25, ease: EASE_CALM }}
                    className="w-8 h-8 rounded-full bg-[#F7F4EF] flex items-center justify-center text-[#1F3A32] shrink-0"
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
                      transition={{ duration: 0.35, ease: EASE_CALM }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-[#5E6763] leading-relaxed border-t border-[#1F3A32]/6">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
