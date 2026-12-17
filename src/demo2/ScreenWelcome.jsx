import { motion } from 'framer-motion'
import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react'
import heroSanctuary from '../assets/hero-sanctuary.jpg'
import { EASE_CALM } from '../utils/motion'

export default function ScreenWelcome({ onNext, onJumpToBook }) {
  return (
    <div className="h-full w-full overflow-y-auto flex flex-col justify-start lg:justify-center lg:grid lg:grid-cols-12 bg-[#16222E] text-[#F4F6F8]">
      {/* Mobile Hero Visual Card */}
      <div className="lg:hidden px-5 pt-5">
        <div className="relative h-44 sm:h-56 w-full rounded-2xl overflow-hidden border border-white/10 shadow-lg">
          <img
            src={heroSanctuary}
            alt="Espacio terapéutico sereno"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#16222E]/85 via-[#16222E]/25 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D4A373]">
              Zayda Pastrana · Psicología
            </span>
          </div>
        </div>
      </div>

      {/* Left Narrative */}
      <div className="lg:col-span-7 flex flex-col justify-center px-5 sm:px-12 lg:px-16 pt-6 pb-24 lg:py-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CALM }}
          className="hidden lg:inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/8 border border-white/12 text-[#D4A373] text-[11px] font-semibold uppercase tracking-[0.22em]"
        >
          <span>Zayda Pastrana · Psicología</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_CALM }}
          className="lg:mt-6 text-[1.95rem] sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.12] text-[#F4F6F8]"
        >
          Un espacio diseñado para escucharte,{' '}
          <span className="font-serif italic font-normal text-[#D4A373]">
            a tu ritmo.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE_CALM }}
          className="mt-4 sm:mt-5 text-sm sm:text-lg text-[#B8C4D0] leading-relaxed max-w-xl"
        >
          Te invito a recorrer este breve espacio interactivo para identificar
          qué necesitas hoy y coordinar tu consulta psicológica de manera
          confidencial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_CALM }}
          className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full bg-[#D4A373] text-[#16222E] font-semibold text-sm sm:text-base hover:bg-[#DFB68C] transition-colors cursor-pointer shadow-lg"
          >
            <span>Comenzar recorrido</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onJumpToBook}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-full border border-white/20 text-[#F4F6F8] text-sm sm:text-base font-medium hover:bg-white/8 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#D4A373]" />
            <span>Ir directo a agendar</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-6 sm:mt-8 flex items-center gap-2.5 text-xs sm:text-sm text-[#8FA1B3]"
        >
          <ShieldCheck className="w-4 h-4 text-[#D4A373] shrink-0" />
          <span>Atención clínica confidencial · Niños, jóvenes, parejas y familias</span>
        </motion.div>
      </div>

      {/* Right Full-Bleed Visual (Desktop) */}
      <div className="hidden lg:block lg:col-span-5 relative overflow-hidden">
        <img
          src={heroSanctuary}
          alt="Espacio terapéutico sereno"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#16222E] via-[#16222E]/35 to-transparent" />
        <div className="absolute bottom-10 left-8 right-8 p-6 rounded-2xl bg-[#16222E]/78 backdrop-blur-md border border-white/12">
          <p className="font-serif italic text-lg text-[#F4F6F8] leading-snug">
            “No tienes que tener todo resuelto para dar el primer paso.”
          </p>
          <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#D4A373]">
            Zayda Pastrana · Psicóloga
          </p>
        </div>
      </div>
    </div>
  )
}
