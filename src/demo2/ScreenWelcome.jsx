import { motion } from 'framer-motion'
import { ArrowRight, Calendar, ShieldCheck } from 'lucide-react'
import heroSanctuary from '../assets/hero-sanctuary.jpg'
import { EASE_CALM } from '../utils/motion'

export default function ScreenWelcome({ onNext, onJumpToBook }) {
  return (
    <div className="h-full w-full flex flex-col lg:grid lg:grid-cols-12 bg-[#16222E] text-[#F4F6F8]">
      {/* Left Narrative */}
      <div className="lg:col-span-7 flex flex-col justify-center px-6 sm:px-12 lg:px-16 py-10 lg:py-0">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_CALM }}
          className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-white/8 border border-white/12 text-[#D4A373] text-[11px] font-semibold uppercase tracking-[0.22em]"
        >
          <span>Zayda Pastrana · Psicología</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_CALM }}
          className="mt-6 text-3xl sm:text-5xl lg:text-[3.4rem] font-semibold tracking-tight leading-[1.1] text-[#F4F6F8]"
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
          className="mt-5 text-base sm:text-lg text-[#B8C4D0] leading-relaxed max-w-xl"
        >
          Te invito a recorrer este breve espacio interactivo para identificar
          qué necesitas hoy y coordinar tu consulta psicológica de manera
          confidencial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_CALM }}
          className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onNext}
            className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#D4A373] text-[#16222E] font-semibold text-sm sm:text-base hover:bg-[#DFB68C] transition-colors cursor-pointer shadow-lg"
          >
            <span>Comenzar recorrido</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.97 }}
            onClick={onJumpToBook}
            className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-white/20 text-[#F4F6F8] text-sm sm:text-base font-medium hover:bg-white/8 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-[#D4A373]" />
            <span>Ir directo a agendar</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mt-8 flex items-center gap-2.5 text-xs sm:text-sm text-[#8FA1B3]"
        >
          <ShieldCheck className="w-4 h-4 text-[#D4A373]" />
          <span>Atención clínica confidencial · Niños, jóvenes, parejas y familias</span>
        </motion.div>
      </div>

      {/* Right Full-Bleed Visual */}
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
