import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import BodyMap from './BodyMap'
import { ZONES } from './demo3Data'
import { EASE_CALM } from '../utils/motion'

export default function ScreenBody({ zones, lastZone, onToggle, onNext }) {
  const info = ZONES.find((z) => z.id === lastZone)

  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-4xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]">
          Paso 1 · Tu cuerpo
        </span>
        <h2 className="mt-2 font-serif text-[1.75rem] sm:text-4xl leading-tight text-white">
          ¿Dónde sientes lo que te pasa?
        </h2>
        <p className="mt-2 text-sm text-[#B6C6D0]">
          Toca las zonas donde notes tensión, peso o molestia. Puedes elegir
          varias.
        </p>

        <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-5 items-center">
          <div className="flex justify-center h-[42dvh] lg:h-[56dvh]">
            <BodyMap selected={zones} onToggle={onToggle} />
          </div>

          <div>
            {/* Accessible chip alternative */}
            <div className="flex flex-wrap gap-2">
              {ZONES.map((z) => {
                const active = zones.includes(z.id)
                return (
                  <button
                    key={z.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => onToggle(z.id)}
                    className={`px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#E9B77C] text-[#0E1B26] border-[#E9B77C]'
                        : 'bg-white/6 text-[#D5E1E8] border-white/14 hover:bg-white/12'
                    }`}
                  >
                    {z.label}
                  </button>
                )
              })}
            </div>

            <div className="mt-4 min-h-[112px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={lastZone || 'empty'}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: EASE_CALM }}
                  className="p-4 rounded-2xl bg-white/6 border border-white/12"
                >
                  {info ? (
                    <>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#E9B77C]">
                        {info.label}
                      </p>
                      <p className="mt-1.5 text-sm text-[#D5E1E8] leading-relaxed">
                        {info.text}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm text-[#9FB3BF] leading-relaxed">
                      Cuando toques una zona, te contaré qué suele significar.
                      No es un diagnóstico: son reacciones humanas muy
                      frecuentes.
                    </p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
              <motion.button
                type="button"
                whileTap={{ scale: 0.97 }}
                disabled={zones.length === 0}
                onClick={onNext}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <span>Continuar</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              <button
                type="button"
                onClick={onNext}
                className="text-xs text-[#9FB3BF] underline underline-offset-4 hover:text-white cursor-pointer text-left"
              >
                No noto nada en el cuerpo ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
