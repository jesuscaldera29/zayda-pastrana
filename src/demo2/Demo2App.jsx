import { useState, useEffect } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { CHAPTERS } from './demo2Data'
import { SPECIALTIES } from '../data/psychologistData'
import { EASE_CALM } from '../utils/motion'
import ScreenWelcome from './ScreenWelcome'
import ScreenMoodSelector from './ScreenMoodSelector'
import ScreenSpecialties from './ScreenSpecialties'
import ScreenSpecialist from './ScreenSpecialist'
import ScreenBooking from './ScreenBooking'

const slideVariants = {
  enter: (direction) => ({
    opacity: 0,
    x: direction > 0 ? 40 : -40,
  }),
  center: {
    opacity: 1,
    x: 0,
  },
  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? -40 : 40,
  }),
}

export default function Demo2App() {
  const [step, setStep] = useState(0)
  const [direction, setDirection] = useState(1)
  const [selectedMoodId, setSelectedMoodId] = useState(null)
  const [recommendedId, setRecommendedId] = useState(null)
  const [selectedSpecialtyId, setSelectedSpecialtyId] = useState(
    SPECIALTIES[0].id
  )
  const [bookingArea, setBookingArea] = useState(SPECIALTIES[0].title)

  const goTo = (nextStep) => {
    if (nextStep < 0 || nextStep >= CHAPTERS.length || nextStep === step) {
      return
    }
    setDirection(nextStep > step ? 1 : -1)
    setStep(nextStep)
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT') return
      if (e.key === 'ArrowRight') goTo(step + 1)
      if (e.key === 'ArrowLeft') goTo(step - 1)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [step])

  const handleSelectMood = (option) => {
    setSelectedMoodId(option.id)
    setRecommendedId(option.recommendedId)
    setSelectedSpecialtyId(option.recommendedId)
    const found = SPECIALTIES.find((s) => s.id === option.recommendedId)
    if (found) setBookingArea(found.title)
    goTo(2)
  }

  const handleBookThis = (areaTitle) => {
    setBookingArea(areaTitle)
    goTo(4)
  }

  const progressPercent = ((step + 1) / CHAPTERS.length) * 100

  return (
    <MotionConfig reducedMotion="user">
      <div className="h-dvh w-screen overflow-hidden flex flex-col bg-[#16222E] select-none relative">
        {/* Top Progress & Chapter Bar */}
        <header className="shrink-0 z-30 bg-[#16222E]/95 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="text-sm sm:text-base font-semibold text-[#F4F6F8] tracking-tight">
              Zayda Pastrana
            </span>
            <span className="hidden sm:inline text-xs text-[#8FA1B3]">
              · Psicología
            </span>
          </div>

          {/* Desktop Chapter Pills */}
          <nav
            aria-label="Progreso del recorrido"
            className="hidden md:flex items-center gap-1.5"
          >
            {CHAPTERS.map((ch) => {
              const active = ch.id === step
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => goTo(ch.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#D4A373] text-[#16222E] font-semibold'
                      : 'text-[#8FA1B3] hover:text-white hover:bg-white/8'
                  }`}
                >
                  {ch.code} · {ch.label}
                </button>
              )
            })}
          </nav>

          {/* Compact Step Counter + Desktop Arrows */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-[#D4A373] mr-1">
              {CHAPTERS[step].code} / 05
            </span>
            <div className="hidden md:flex items-center gap-2">
              <button
                type="button"
                onClick={() => goTo(step - 1)}
                disabled={step === 0}
                aria-label="Pantalla anterior"
                className="p-2 rounded-full border border-white/15 text-white disabled:opacity-30 hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => goTo(step + 1)}
                disabled={step === CHAPTERS.length - 1}
                aria-label="Siguiente pantalla"
                className="p-2 rounded-full border border-white/15 text-white disabled:opacity-30 hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Linear Progress Indicator */}
        <div className="h-0.5 w-full bg-white/10 shrink-0">
          <motion.div
            className="h-full bg-[#D4A373]"
            animate={{ width: `${progressPercent}%` }}
            transition={{ duration: 0.45, ease: EASE_CALM }}
          />
        </div>

        {/* Screen Stage */}
        <main className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.38, ease: EASE_CALM }}
              className="h-full w-full"
            >
              {step === 0 && (
                <ScreenWelcome
                  onNext={() => goTo(1)}
                  onJumpToBook={() => goTo(4)}
                />
              )}
              {step === 1 && (
                <ScreenMoodSelector
                  selectedMoodId={selectedMoodId}
                  onSelectMood={handleSelectMood}
                  onSkip={() => goTo(2)}
                />
              )}
              {step === 2 && (
                <ScreenSpecialties
                  selectedSpecialtyId={selectedSpecialtyId}
                  recommendedId={recommendedId}
                  onSelectSpecialty={setSelectedSpecialtyId}
                  onBookThis={handleBookThis}
                />
              )}
              {step === 3 && <ScreenSpecialist onNext={() => goTo(4)} />}
              {step === 4 && <ScreenBooking initialArea={bookingArea} />}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Mobile Thumb-Friendly Bottom Dock */}
        <nav
          aria-label="Navegación móvil"
          className="md:hidden fixed bottom-3 inset-x-4 z-40 bg-[#16222E]/92 backdrop-blur-lg border border-white/15 rounded-full px-3 py-2 shadow-2xl flex items-center justify-between"
        >
          <button
            type="button"
            onClick={() => goTo(step - 1)}
            disabled={step === 0}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium text-white disabled:opacity-30 active:scale-95 transition-transform"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Atrás</span>
          </button>

          <div className="flex items-center gap-1.5">
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                aria-label={`Ir a ${ch.label}`}
                onClick={() => goTo(ch.id)}
                className={`h-2 rounded-full transition-all ${
                  ch.id === step
                    ? 'w-5 bg-[#D4A373]'
                    : 'w-2 bg-white/25'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(step + 1)}
            disabled={step === CHAPTERS.length - 1}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold text-[#D4A373] disabled:opacity-30 active:scale-95 transition-transform"
          >
            <span>Siguiente</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </nav>
      </div>
    </MotionConfig>
  )
}
