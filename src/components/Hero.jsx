import { motion } from 'framer-motion'
import { ArrowRight, ShieldCheck, ArrowDown, Sparkles } from 'lucide-react'
import { EASE_CALM, fadeUp } from '../utils/motion'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Subtle organic background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[520px] h-[520px] rounded-full bg-[#C67D5C]/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[420px] h-[420px] rounded-full bg-[#1F3A32]/6 blur-3xl"
      />

      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Copy */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.05}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1F3A32]/8 border border-[#1F3A32]/12 text-[#1F3A32] text-xs font-medium tracking-wide uppercase mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C67D5C]" />
            <span>Psicología Clínica y Acompañamiento Emocional</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.14}
            className="font-serif text-4xl sm:text-5xl lg:text-[3.45rem] font-normal leading-[1.12] tracking-tight text-[#1F3A32]"
          >
            Cuidar tu salud mental es el primer paso para volver a{' '}
            <span className="italic text-[#C67D5C]">habitarte con paz.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.24}
            className="mt-6 text-base sm:text-lg text-[#5E6763] leading-relaxed max-w-xl"
          >
            Un espacio terapéutico profesional, cálido y confidencial donde
            podrás hablar sin juicios, comprender lo que sientes y construir
            herramientas reales para tu bienestar emocional y tus vínculos.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.34}
            className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto"
          >
            <motion.a
              href="#agendar"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-[#1F3A32] text-[#F7F4EF] text-sm sm:text-base font-medium hover:bg-[#2B4D43] transition-colors shadow-[0_10px_30px_-10px_rgba(31,58,50,0.4)]"
            >
              <span>Agendar primera consulta</span>
              <ArrowRight className="w-4 h-4 text-[#C67D5C] transition-transform duration-300 group-hover:translate-x-1" />
            </motion.a>

            <motion.a
              href="#especialidades"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#1F3A32]/20 text-[#1F3A32] text-sm sm:text-base font-medium hover:bg-[#1F3A32]/5 transition-colors"
            >
              <span>Explorar áreas de atención</span>
              <ArrowDown className="w-4 h-4" />
            </motion.a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.44}
            className="mt-8 pt-6 border-t border-[#1F3A32]/10 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-[#5E6763]"
          >
            <div className="inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#4A6B5D]" />
              <span>Atención 100% confidencial</span>
            </div>
            <span className="hidden sm:inline text-[#1F3A32]/20">•</span>
            <span>Niños, jóvenes, adultos, parejas y familias</span>
          </motion.div>
        </div>

        {/* Right Visual Composition (Editorial Organic Arch) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: EASE_CALM }}
          className="lg:col-span-5 relative flex justify-center"
        >
          <div className="relative w-full max-w-[400px] aspect-[4/5] rounded-t-[220px] rounded-b-[28px] bg-gradient-to-b from-[#EDE7DD] to-[#E2D9CB] p-6 sm:p-8 border border-[#1F3A32]/10 shadow-[0_24px_60px_-20px_rgba(31,58,50,0.16)] flex flex-col justify-between overflow-hidden">
            {/* Botanical Calm SVG Artwork */}
            <svg
              viewBox="0 0 320 380"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-full h-full opacity-85 pointer-events-none"
            >
              <circle cx="240" cy="95" r="72" fill="#C67D5C" fillOpacity="0.16" />
              <circle cx="105" cy="240" r="95" fill="#1F3A32" fillOpacity="0.06" />
              <path
                d="M160 355C160 265 162 185 182 110"
                stroke="#1F3A32"
                strokeOpacity="0.35"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M166 235C130 225 108 198 106 170C134 174 158 195 166 235Z"
                fill="#4A6B5D"
                fillOpacity="0.28"
              />
              <path
                d="M170 192C205 182 228 156 232 128C202 132 178 154 170 192Z"
                fill="#1F3A32"
                fillOpacity="0.2"
              />
              <path
                d="M163 280C196 272 218 250 222 225C194 228 171 247 163 280Z"
                fill="#C67D5C"
                fillOpacity="0.25"
              />
            </svg>

            <div className="relative z-10 flex justify-between items-start">
              <span className="px-3 py-1 rounded-full bg-[#F7F4EF]/90 backdrop-blur-sm text-[11px] font-medium tracking-wider uppercase text-[#1F3A32]">
                Espacio Seguro
              </span>
            </div>

            <div className="relative z-10 bg-[#F7F4EF]/92 backdrop-blur-md rounded-2xl p-5 border border-[#1F3A32]/8 shadow-sm">
              <p className="font-serif italic text-lg text-[#1F3A32] leading-snug">
                “Sanar no significa olvidar lo que duele, sino aprender a
                caminar con mayor calma y claridad.”
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-[#5E6763]">
                <span className="font-semibold text-[#1F3A32]">
                  Zayda Pastrana
                </span>
                <span>Psicóloga</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
