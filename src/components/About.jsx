import { motion } from 'framer-motion'
import { Award, Heart, Lock } from 'lucide-react'
import { EASE_CALM, VIEWPORT_CONFIG, fadeUp } from '../utils/motion'
import zaydaPortrait from '../assets/zayda-portrait.jpg'

const PILLARS = [
  {
    icon: Lock,
    title: 'Confidencialidad ética',
    text: 'Tu historia y tu proceso están protegidos bajo reserva profesional.',
  },
  {
    icon: Heart,
    title: 'Escucha sin juicios',
    text: 'Un acompañamiento cálido que respeta tus tiempos y emociones.',
  },
  {
    icon: Award,
    title: 'Atención integral',
    text: 'Enfoque adaptado a niños, jóvenes, adultos, parejas y familias.',
  },
]

export default function About() {
  return (
    <section id="sobre-mi" className="py-20 sm:py-28 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Portrait Frame (Ready for Zayda's official photo) */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={VIEWPORT_CONFIG}
          transition={{ duration: 0.8, ease: EASE_CALM }}
          className="lg:col-span-5 flex justify-center"
        >
          <div className="relative w-full max-w-[380px] aspect-[3/4] rounded-3xl bg-[#EDE7DD] border border-[#1F3A32]/12 overflow-hidden shadow-[0_20px_50px_-20px_rgba(31,58,50,0.18)]">
            <img
              src={zaydaPortrait}
              alt="Zayda Pastrana - Psicóloga"
              className="w-full h-full object-cover object-top"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1F3A32]/80 via-[#1F3A32]/30 to-transparent pointer-events-none"
            />
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between text-[#F7F4EF]">
              <div>
                <p className="font-serif text-xl leading-tight">
                  Zayda Pastrana
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#F7F4EF]/85 mt-1">
                  Psicóloga
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Bio & Pillars */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="lg:col-span-7"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-[#C67D5C] font-semibold">
            Sobre la especialista
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1F3A32] leading-tight">
            Zayda Pastrana
          </h2>
          <p className="mt-5 text-[#5E6763] text-base sm:text-lg leading-relaxed">
            Creo profundamente en la terapia como un lugar de encuentro humano,
            donde la rigurosidad profesional se une con la empatía. Mi propósito
            es acompañarte a comprender lo que hoy te genera malestar y brindarte
            herramientas prácticas para construir relaciones más sanas y una
            vida emocional con mayor calma.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div
                  key={pillar.title}
                  className="p-5 rounded-2xl bg-white border border-[#1F3A32]/10"
                >
                  <Icon className="w-5 h-5 text-[#C67D5C] mb-3" />
                  <h3 className="font-serif text-lg text-[#1F3A32]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5E6763] leading-relaxed">
                    {pillar.text}
                  </p>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
