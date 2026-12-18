import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import LoadSlider from './LoadSlider'

export default function ScreenCheckout({ before, after, onChangeAfter, onNext }) {
  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-xl">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]">
          Un momento para ti
        </span>
        <h2 className="mt-2 font-serif text-[1.75rem] sm:text-4xl leading-tight text-white">
          ¿Cómo te sientes ahora?
        </h2>
        <p className="mt-2 text-sm text-[#B6C6D0]">
          Al empezar marcaste{' '}
          <strong className="text-[#E9B77C]">{before}</strong>. Mueve el control
          con total honestidad: no hay respuesta correcta.
        </p>

        <div className="mt-6 p-5 sm:p-6 rounded-2xl bg-white/6 border border-white/12">
          <LoadSlider id="after-load" value={after} onChange={onChangeAfter} />
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={onNext}
          className="mt-6 w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer"
        >
          <span>Continuar</span>
          <ArrowRight className="w-4 h-4" />
        </motion.button>
      </div>
    </div>
  )
}
