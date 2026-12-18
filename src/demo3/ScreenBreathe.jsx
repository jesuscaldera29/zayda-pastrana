import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Play } from 'lucide-react'

const CYCLES = 3

export default function ScreenBreathe({ onNext }) {
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState('inhala')
  const [cycle, setCycle] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!running || done) return undefined
    const duration = phase === 'inhala' ? 4000 : 6000
    const timer = setTimeout(() => {
      if (phase === 'inhala') {
        setPhase('exhala')
      } else if (cycle + 1 >= CYCLES) {
        setDone(true)
        setRunning(false)
      } else {
        setCycle((c) => c + 1)
        setPhase('inhala')
      }
    }, duration)
    return () => clearTimeout(timer)
  }, [running, phase, cycle, done])

  const expanded = running && phase === 'inhala'

  let label = 'Listo/a cuando tú quieras'
  if (running) {
    label = phase === 'inhala' ? 'Inhala por la nariz…' : 'Exhala lento por la boca…'
  }
  if (done) label = 'Muy bien. Eso es todo.'

  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#EAF1F5]">
      <div className="m-auto w-full max-w-xl text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#E9B77C]">
          Paso 3 · Respirar
        </span>
        <h2 className="mt-2 font-serif text-[1.75rem] sm:text-4xl leading-tight text-white">
          Tres respiraciones, a tu ritmo
        </h2>
        <p className="mt-2 text-sm text-[#B6C6D0]">
          Inhala 4 segundos, exhala 6. Exhalar más largo le indica al cuerpo
          que puede bajar la alarma.
        </p>

        <div className="relative mx-auto mt-6 h-64 w-64 flex items-center justify-center">
          <div className="absolute h-60 w-60 rounded-full border border-white/12" />
          <motion.div
            animate={{ scale: expanded ? 1.5 : 1 }}
            transition={{
              duration: running ? (phase === 'inhala' ? 4 : 6) : 0.6,
              ease: 'easeInOut',
            }}
            className="h-36 w-36 rounded-full bg-gradient-to-br from-[#6FA8A0] to-[#E9B77C] shadow-[0_0_60px_-10px_rgba(233,183,124,0.55)]"
          />
        </div>

        <p
          aria-live="polite"
          className="mt-4 min-h-[28px] font-serif text-xl text-white"
        >
          {label}
        </p>

        <div className="mt-3 flex justify-center gap-2" aria-hidden="true">
          {Array.from({ length: CYCLES }).map((_, i) => (
            <span
              key={i}
              className={`h-2 w-2 rounded-full transition-colors ${
                i < cycle || done ? 'bg-[#E9B77C]' : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        <div className="mt-7 flex flex-col items-center gap-3">
          {!running && !done && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() => setRunning(true)}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>Comenzar</span>
            </motion.button>
          )}
          {done && (
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onNext}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors cursor-pointer"
            >
              <span>Continuar</span>
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          )}
          {!done && (
            <button
              type="button"
              onClick={onNext}
              className="text-xs text-[#9FB3BF] underline underline-offset-4 hover:text-white cursor-pointer"
            >
              Saltar este paso
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
