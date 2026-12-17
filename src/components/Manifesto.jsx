import { motion } from 'framer-motion'
import { VIEWPORT_CONFIG, fadeUp } from '../utils/motion'

export default function Manifesto() {
  return (
    <section className="bg-[#1F3A32] text-[#F7F4EF] py-16 sm:py-20 px-5 sm:px-8 relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 w-72 h-72 rounded-full bg-[#C67D5C]/15 blur-3xl"
      />
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={VIEWPORT_CONFIG}
        className="max-w-4xl mx-auto text-center relative z-10"
      >
        <p className="text-xs uppercase tracking-[0.25em] text-[#C67D5C] font-medium mb-4">
          Acompañamiento con sentido humano
        </p>
        <h2 className="font-serif text-2xl sm:text-4xl font-normal leading-snug text-[#F7F4EF]">
          Pedir ayuda no es señal de debilidad; es una decisión valiente para
          recuperar tu equilibrio y transformar la manera en que te relacionas
          contigo y con quienes amas.
        </h2>
      </motion.div>
    </section>
  )
}
