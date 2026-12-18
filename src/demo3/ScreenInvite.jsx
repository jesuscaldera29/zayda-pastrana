import { motion } from 'framer-motion'
import { MessageCircle, RotateCcw, LifeBuoy } from 'lucide-react'
import {
  SPECIALTIES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/psychologistData'
import { CRISIS_RESOURCES, DISCLAIMER, EMOTIONS, ZONES } from './demo3Data'

function buildResult(before, after) {
  const diff = before - after
  if (diff > 0) {
    return `Tu nivel de carga pasó de ${before} a ${after}. Eso es lo que puede hacer un rato de pausa y atención. En consulta lo trabajamos con más profundidad y a tu medida.`
  }
  if (diff === 0) {
    return `Tu nivel se mantiene en ${after}. Está bien: unos minutos no resuelven todo, y justamente para eso existe el acompañamiento.`
  }
  return `Tu nivel subió de ${before} a ${after}. A veces, al detenernos, aparece lo que veníamos evitando. No tienes que sostenerlo sola/o: conversarlo con alguien puede ayudarte.`
}

export default function ScreenInvite({
  before,
  after,
  zones,
  emotionId,
  areaId,
  onChangeArea,
  onRestart,
}) {
  const emotion = EMOTIONS.find((e) => e.id === emotionId)
  const area = SPECIALTIES.find((s) => s.id === areaId) || SPECIALTIES[0]
  const zoneLabels = ZONES.filter((z) => zones.includes(z.id)).map((z) =>
    z.label.toLowerCase()
  )

  const parts = ['Hola Zayda, hice la micro-sesión en tu página.']
  if (zoneLabels.length) parts.push(`Sentí la carga en: ${zoneLabels.join(', ')}.`)
  if (emotion) parts.push(`Me identifico con: ${emotion.label.toLowerCase()}.`)
  parts.push(`Mi nivel de carga fue de ${before} a ${after} (de 0 a 10).`)
  parts.push(`Me gustaría agendar una cita de ${area.title}.`)
  const message = parts.join(' ')

  return (
    <div className="h-full w-full overflow-y-auto px-5 sm:px-10 pt-6 pb-10 flex flex-col text-[#0E1B26]">
      <div className="m-auto w-full max-w-2xl">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A8672F]"
        >
          Esto fue solo una muestra
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-2 font-serif text-[1.9rem] sm:text-5xl leading-[1.12]"
        >
          Lo que acabas de hacer es parte de lo que hacemos en consulta.
        </motion.h2>

        <p className="mt-4 p-4 rounded-2xl bg-white border border-[#0E1B26]/10 text-sm sm:text-base leading-relaxed text-[#2B3A44]">
          {buildResult(before, after)}
        </p>

        <div className="mt-6 p-5 rounded-2xl bg-[#0E1B26] text-[#EAF1F5]">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#E9B77C] font-semibold">
            Área sugerida para ti
          </p>
          <p className="mt-1 font-serif text-2xl text-white">{area.title}</p>
          <p className="mt-1 text-sm text-[#B6C6D0]">{area.shortDesc}</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {SPECIALTIES.map((s) => {
              const active = s.id === area.id
              return (
                <button
                  key={s.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeArea(s.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-colors cursor-pointer border ${
                    active
                      ? 'bg-[#E9B77C] text-[#0E1B26] border-[#E9B77C] font-semibold'
                      : 'bg-white/6 text-[#D5E1E8] border-white/14 hover:bg-white/12'
                  }`}
                >
                  {s.title}
                </button>
              )
            })}
          </div>

          <motion.a
            href={buildWhatsAppUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            whileTap={{ scale: 0.97 }}
            className="mt-5 w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-[#E9B77C] text-[#0E1B26] font-semibold text-sm hover:bg-[#F0C592] transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Escribirle a Zayda por WhatsApp</span>
          </motion.a>
          <p className="mt-2 text-center text-[11px] text-[#8FA3B0]">
            Se abrirá un mensaje ya redactado al +57 {WHATSAPP_DISPLAY}. Tú
            decides si lo envías.
          </p>
        </div>

        <button
          type="button"
          onClick={onRestart}
          className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-[#2B3A44] underline underline-offset-4 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Repetir la micro-sesión</span>
        </button>

        <div className="mt-6 p-4 rounded-2xl border border-[#0E1B26]/15 bg-white/60 text-xs text-[#2B3A44] leading-relaxed">
          <p className="flex items-center gap-2 font-semibold text-[#0E1B26]">
            <LifeBuoy className="w-4 h-4 text-[#A8672F]" />
            <span>Si necesitas ayuda urgente</span>
          </p>
          <p className="mt-1">
            Si estás en peligro o piensas en hacerte daño, busca ayuda ahora:
          </p>
          <ul className="mt-1.5 space-y-0.5">
            {CRISIS_RESOURCES.map((r) => (
              <li key={r.label}>
                {r.label}: <strong>{r.value}</strong>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[#5C6B73]">{DISCLAIMER}</p>
        </div>
      </div>
    </div>
  )
}
