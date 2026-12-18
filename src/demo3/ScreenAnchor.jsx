import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Check } from 'lucide-react'
import { ANCHOR_STEPS } from './demo3Data'

export default function ScreenAnchor({ onNext }) {
  const [doneSteps, setDoneSteps] = useState([])
  const allDone = doneSteps.length === ANCHOR_STEPS.length

  const toggle = (count) =>
    setDoneSteps((prev) =>
      prev.includes(count) ? prev.filter((c) => c !== count) : [...prev, count]
    )

  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-2xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]">
          Paso 4 · Anclar
        </span>
        <h2 className="mt-2 font-serif text-[1.75rem] sm:text-4xl leading-tight text-white">
          Vuelve al presente: 5-4-3-2-1
        </h2>
        <p className="mt-2 text-sm text-[#B6C6D0]">
          Haz cada paso con calma y márcalo cuando termines. Así la mente deja
          de anticipar y regresa al aquí y ahora.
        </p>

        <div className="mt-5 space-y-2.5">
          {ANCHOR_STEPS.map((s) => {
            const active = doneSteps.includes(s.count)
            return (
              <motion.button
                key={s.count}
                type="button"
                whileTap={{ scale: 0.98 }}
                aria-pressed={active}
                onClick={() => toggle(s.count)}
                className={`w-full text-left flex items-center gap-4 p-4 rounded-2xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#6FA8A0]/20 border-[#6FA8A0]/50'
                    : 'bg-white/6 border-white/12 hover:bg-white/12'
                }`}
              >
                <span
                  className={`h-11 w-11 shrink-0 rounded-full flex items-center justify-center font-serif text-xl ${
                    active
                      ? 'bg-[#E9B77C] text-[#0E1B26]'
                      : 'bg-white/10 text-[#E9B77C]'
                  }`}
                >
                  {active ? <Check className="w-5 h-5" /> : s.count}
                </span>
                <span>
                  <span className="block text-sm sm:text-base font-semibold text-white">
                    {s.title}
                  </span>
                  <span className="block mt-0.5 text-xs sm:text-sm text-[#B6C6D0]">
                    {s.prompt}
                  </span>
                </span>
              </motion.button>
            )
          })}
        </div>

        <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3">
          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            disabled={!allDone}
            onClick={onNext}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <span>Ver cómo me siento</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
          <button
            type="button"
            onClick={onNext}
            className="text-xs text-[#9FB3BF] underline underline-offset-4 hover:text-white cursor-pointer text-left"
          >
            Saltar este paso
          </button>
        </div>
      </div>
    </div>
  )
}
