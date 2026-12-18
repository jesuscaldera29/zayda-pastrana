import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import LoadSlider from './LoadSlider'
import { DISCLAIMER } from './demo3Data'
import { EASE_CALM } from '../utils/motion'

const PILLS = ['Cuerpo', 'Nombrar', 'Respirar', 'Anclar']

export default function ScreenIntro({ before, onChangeBefore, onNext }) {
  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-2xl">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CALM }}
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]"
        >
          Micro-sesión · 3 minutos
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_CALM }}
          className="mt-3 font-serif text-[2rem] sm:text-5xl leading-[1.12] text-white"
        >
          Antes de hablar de terapia,{' '}
          <span className="italic text-[#E9B77C]">probemos 3 minutos.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE_CALM }}
          className="mt-4 text-sm sm:text-base text-[#B6C6D0] leading-relaxed"
        >
          Una experiencia guiada para notar qué pasa en tu cuerpo, ponerle
          nombre a lo que sientes y respirar con calma. Sin registros: todo
          ocurre en tu pantalla.
        </motion.p>

        <div className="mt-5 flex flex-wrap gap-2">
          {PILLS.map((p, i) => (
            <span
              key={p}
              className="px-3 py-1.5 rounded-full bg-white/8 border border-white/12 text-xs text-[#D5E1E8]"
            >
              {i + 1}. {p}
            </span>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_CALM }}
          className="mt-7 p-5 sm:p-6 rounded-2xl bg-white/6 border border-white/12"
        >
          <label
            htmlFor="before-load"
            className="block text-sm sm:text-base font-medium text-white mb-4"
          >
            ¿Qué tan cargado/a te sientes ahora mismo?
          </label>
          <LoadSlider id="before-load" value={before} onChange={onChangeBefore} />
        </motion.div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-base hover:bg-[#F0C592] transition-colors cursor-pointer"
        >
          <span>Empezar</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>

        <p className="mt-5 flex items-start gap-2 text-[11px] sm:text-xs text-[#8FA3B0] leading-relaxed">
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#6FA8A0]" />
          <span>{DISCLAIMER}</span>
        </p>
      </div>
    </div>
  )
}
