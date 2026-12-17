import { motion } from 'framer-motion'
import { ArrowRight, Compass } from 'lucide-react'
import { MOOD_OPTIONS } from './demo2Data'
import { EASE_CALM } from '../utils/motion'

export default function ScreenMoodSelector({
  selectedMoodId,
  onSelectMood,
  onSkip,
}) {
  return (
    <div className="h-full w-full flex flex-col justify-center bg-[#F4F6F8] text-[#16222E] px-6 sm:px-12 lg:px-20 py-8 overflow-y-auto">
      <div className="max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_CALM }}
          className="max-w-2xl"
        >
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-[#5C7A99]">
            <Compass className="w-4 h-4 text-[#D4A373]" />
            <span>Paso 02 · Tu momento actual</span>
          </span>
          <h2 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#16222E]">
            ¿Qué describe mejor lo que estás buscando hoy?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#526273]">
            Elige una opción y te mostraré el área de acompañamiento más
            adecuada para ti.
          </p>
        </motion.div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOOD_OPTIONS.map((option, idx) => {
            const isSelected = selectedMoodId === option.id
            return (
              <motion.button
                key={option.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.07, ease: EASE_CALM }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectMood(option)}
                className={`text-left p-6 sm:p-7 rounded-2xl border transition-all cursor-pointer group flex flex-col justify-between ${
                  isSelected
                    ? 'bg-[#16222E] text-[#F4F6F8] border-[#16222E] shadow-xl'
                    : 'bg-white text-[#16222E] border-[#16222E]/10 hover:border-[#5C7A99] hover:shadow-md'
                }`}
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-semibold leading-snug">
                    {option.title}
                  </h3>
                  <p
                    className={`mt-2 text-sm leading-relaxed ${
                      isSelected ? 'text-[#B8C4D0]' : 'text-[#526273]'
                    }`}
                  >
                    {option.subtitle}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4A373]">
                  <span>Ver recomendación</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </motion.button>
            )
          })}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onSkip}
            className="text-xs sm:text-sm font-medium text-[#526273] hover:text-[#16222E] underline underline-offset-4 cursor-pointer"
          >
            Omitir y ver todas las especialidades →
          </button>
        </div>
      </div>
    </div>
  )
}
