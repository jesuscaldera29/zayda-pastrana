import { motion } from 'framer-motion'
import { PROCESS_STEPS } from '../data/psychologistData'
import {
  VIEWPORT_CONFIG,
  fadeUp,
  staggerContainer,
  cardItem,
} from '../utils/motion'

export default function Process() {
  return (
    <section
      id="proceso"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-[#EDE7DD]/65 border-y border-[#1F3A32]/8"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center max-w-2xl mx-auto mb-14 sm:mb-16"
        >
          <span className="text-xs uppercase tracking-[0.22em] text-[#C67D5C] font-semibold">
            Sin complicaciones
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#1F3A32]">
            Así iniciamos tu proceso
          </h2>
          <p className="mt-4 text-[#5E6763] text-base sm:text-lg">
            Dar el primer paso suele ser lo más difícil. Por eso hacemos que
            agendar tu consulta sea simple, cercano y claro desde el inicio.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8"
        >
          {PROCESS_STEPS.map((step) => (
            <motion.div
              key={step.number}
              variants={cardItem}
              whileHover={{ y: -4 }}
              className="bg-[#F7F4EF] rounded-3xl p-8 border border-[#1F3A32]/10 shadow-[0_12px_32px_-18px_rgba(31,58,50,0.12)] relative"
            >
              <span className="font-serif text-4xl sm:text-5xl text-[#C67D5C]/80 font-light">
                {step.number}
              </span>
              <h3 className="mt-4 font-serif text-2xl text-[#1F3A32]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#5E6763] leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
