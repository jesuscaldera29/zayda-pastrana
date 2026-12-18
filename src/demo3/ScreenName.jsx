import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { EMOTIONS } from './demo3Data'
import { EASE_CALM } from '../utils/motion'

export default function ScreenName({ emotionId, onSelect, onNext }) {
  const current = EMOTIONS.find((e) => e.id === emotionId)

  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-3xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]">
          Paso 2 · Ponerle nombre
        </span>
        <h2 className="mt-2 font-serif text-[1.75rem] sm:text-4xl leading-tight text-white">
          ¿Cuál se parece más a lo que sientes?
        </h2>
        <p className="mt-2 text-sm text-[#B6C6D0]">
          No tiene que ser perfecto. Ponerle nombre a una emoción ayuda a que
          pierda parte de su intensidad.
        </p>

        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {EMOTIONS.map((e) => {
            const active = e.id === emotionId
            return (
              <motion.button
                key={e.id}
                type="button"
                whileTap={{ scale: 0.98 }}
                aria-pressed={active}
                onClick={() => onSelect(e.id)}
                className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                  active
                    ? 'bg-[#E9B77C] text-[#0E1B26] border-[#E9B77C]'
                    : 'bg-white/6 text-[#EAF1F5] border-white/12 hover:bg-white/12'
                }`}
              >
                <span>
                  <span className="block text-sm sm:text-base font-semibold">
                    {e.label}
                  </span>
                  <span
                    className={`block mt-0.5 text-xs ${
                      active ? 'text-[#0E1B26]/75' : 'text-[#9FB3BF]'
                    }`}
                  >
                    {e.hint}
                  </span>
                </span>
                {active && <Check className="w-4 h-4 shrink-0 mt-0.5" />}
              </motion.button>
            )
          })}
        </div>

        <div className="mt-4 min-h-[84px]">
          <AnimatePresence mode="wait">
            {current && (
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: EASE_CALM }}
                className="p-4 rounded-2xl bg-[#6FA8A0]/14 border border-[#6FA8A0]/35 text-sm text-[#D5E1E8] leading-relaxed"
              >
                {current.explain}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          disabled={!emotionId}
          onClick={onNext}
          className="mt-4 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <span>Ahora, respiremos</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  )
}
