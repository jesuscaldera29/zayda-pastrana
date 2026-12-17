import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'
import { SPECIALTIES } from '../data/psychologistData'
import { EASE_CALM } from '../utils/motion'

export default function ScreenSpecialties({
  selectedSpecialtyId,
  recommendedId,
  onSelectSpecialty,
  onBookThis,
}) {
  const active =
    SPECIALTIES.find((s) => s.id === selectedSpecialtyId) || SPECIALTIES[0]

  return (
    <div className="h-full w-full flex flex-col justify-center bg-[#16222E] text-[#F4F6F8] px-6 sm:px-12 lg:px-16 py-8 overflow-y-auto">
      <div className="max-w-6xl mx-auto w-full">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A373]">
              Paso 03 · Áreas de atención
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-semibold tracking-tight">
              Especialidades terapéuticas
            </h2>
          </div>
          {recommendedId && (
            <span className="inline-flex items-center gap-1.5 self-start sm:self-auto px-3.5 py-1.5 rounded-full bg-[#D4A373]/18 border border-[#D4A373]/40 text-[#D4A373] text-xs font-medium">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Sugerida según tu respuesta</span>
            </span>
          )}
        </div>

        {/* Horizontal Pill Selector */}
        <div className="flex flex-wrap gap-2 mb-7">
          {SPECIALTIES.map((item) => {
            const isSelected = item.id === active.id
            const isRec = item.id === recommendedId
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectSpecialty(item.id)}
                className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer flex items-center gap-2 ${
                  isSelected
                    ? 'bg-[#D4A373] text-[#16222E] font-semibold shadow-md'
                    : 'bg-white/8 text-[#B8C4D0] hover:bg-white/14 hover:text-white border border-white/10'
                }`}
              >
                <span>{item.title}</span>
                {isRec && !isSelected && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4A373]" />
                )}
              </motion.button>
            )
          })}
        </div>

        {/* Active Specialty Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3, ease: EASE_CALM }}
            className="bg-white/6 backdrop-blur-md border border-white/12 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
          >
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.2em] text-[#D4A373] font-semibold">
                {active.tagline}
              </p>
              <h3 className="mt-2 text-2xl sm:text-4xl font-semibold text-white">
                {active.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#C8D2DC] leading-relaxed">
                {active.fullDesc}
              </p>
            </div>

            <div className="lg:col-span-5 bg-[#111A24]/70 rounded-2xl p-6 border border-white/8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D4A373] mb-4">
                Enfoque de trabajo
              </p>
              <ul className="space-y-3">
                {active.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#D4A373] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onBookThis(active.title)}
                className="mt-6 w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#D4A373] text-[#16222E] font-semibold text-sm hover:bg-[#DFB68C] transition-colors cursor-pointer"
              >
                <span>Agendar {active.title}</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
