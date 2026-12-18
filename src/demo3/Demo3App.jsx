import { useState } from 'react'
import { MotionConfig, motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { EMOTIONS, STEP_BG } from './demo3Data'
import { EASE_CALM } from '../utils/motion'
import ScreenIntro from './ScreenIntro'
import ScreenBody from './ScreenBody'
import ScreenName from './ScreenName'
import ScreenBreathe from './ScreenBreathe'
import ScreenAnchor from './ScreenAnchor'
import ScreenCheckout from './ScreenCheckout'
import ScreenInvite from './ScreenInvite'

const LAST_STEP = 6

export default function Demo3App() {
  const [step, setStep] = useState(0)
  const [before, setBefore] = useState(6)
  const [after, setAfter] = useState(6)
  const [zones, setZones] = useState([])
  const [lastZone, setLastZone] = useState(null)
  const [emotionId, setEmotionId] = useState(null)
  const [areaOverride, setAreaOverride] = useState(null)

  const areaId =
    areaOverride ||
    EMOTIONS.find((e) => e.id === emotionId)?.specialtyId ||
    'crecimiento'

  const next = () => setStep((s) => Math.min(s + 1, LAST_STEP))
  const back = () => setStep((s) => Math.max(s - 1, 0))

  const toggleZone = (id) => {
    setZones((prev) => {
      const exists = prev.includes(id)
      return exists ? prev.filter((z) => z !== id) : [...prev, id]
    })
    setLastZone(id)
  }

  const goToCheckout = () => {
    setAfter(before)
    next()
  }

  const restart = () => {
    setStep(0)
    setZones([])
    setLastZone(null)
    setEmotionId(null)
    setAreaOverride(null)
    setBefore(6)
    setAfter(6)
  }

  const isLight = step === LAST_STEP
  const progress = (step / LAST_STEP) * 100

  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        animate={{ backgroundColor: STEP_BG[step] }}
        transition={{ duration: 0.9, ease: EASE_CALM }}
        className="h-dvh w-screen overflow-hidden flex flex-col"
      >
        <header
          className={`shrink-0 px-4 sm:px-8 py-3 flex items-center justify-between gap-3 ${
            isLight ? 'text-[#0E1B26]' : 'text-[#EAF1F5]'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={back}
              disabled={step === 0}
              aria-label="Volver al paso anterior"
              className="p-2 -ml-2 rounded-full disabled:opacity-0 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <span className="text-sm font-semibold tracking-tight truncate">
              Zayda Pastrana
            </span>
            <span
              className={`hidden sm:inline text-xs ${
                isLight ? 'text-[#5C6B73]' : 'text-[#8FA3B0]'
              }`}
            >
              · Micro-sesión
            </span>
          </div>
          <a
            href="/"
            className={`text-xs underline underline-offset-4 ${
              isLight ? 'text-[#5C6B73]' : 'text-[#8FA3B0] hover:text-white'
            }`}
          >
            Salir
          </a>
        </header>

        <div
          className={`h-0.5 w-full shrink-0 ${
            isLight ? 'bg-[#0E1B26]/10' : 'bg-white/10'
          }`}
        >
          <motion.div
            className="h-full bg-[#E9B77C]"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.6, ease: EASE_CALM }}
          />
        </div>

        <main className="flex-1 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: EASE_CALM }}
              className="h-full w-full"
            >
              {step === 0 && (
                <ScreenIntro
                  before={before}
                  onChangeBefore={setBefore}
                  onNext={next}
                />
              )}
              {step === 1 && (
                <ScreenBody
                  zones={zones}
                  lastZone={lastZone}
                  onToggle={toggleZone}
                  onNext={next}
                />
              )}
              {step === 2 && (
                <ScreenName
                  emotionId={emotionId}
                  onSelect={setEmotionId}
                  onNext={next}
                />
              )}
              {step === 3 && <ScreenBreathe onNext={next} />}
              {step === 4 && <ScreenAnchor onNext={goToCheckout} />}
              {step === 5 && (
                <ScreenCheckout
                  before={before}
                  after={after}
                  onChangeAfter={setAfter}
                  onNext={next}
                />
              )}
              {step === 6 && (
                <ScreenInvite
                  before={before}
                  after={after}
                  zones={zones}
                  emotionId={emotionId}
                  areaId={areaId}
                  onChangeArea={setAreaOverride}
                  onRestart={restart}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </motion.div>
    </MotionConfig>
  )
}
