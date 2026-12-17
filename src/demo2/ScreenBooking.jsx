import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, CalendarClock, Check } from 'lucide-react'
import {
  SPECIALTIES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/psychologistData'

const TIMES = ['Mañana', 'Tarde', 'Flexible']

export default function ScreenBooking({ initialArea }) {
  const [area, setArea] = useState(initialArea || SPECIALTIES[0].title)
  const [time, setTime] = useState(TIMES[0])
  const [name, setName] = useState('')

  const message = `Hola Zayda, ${
    name.trim() ? `soy ${name.trim()} y ` : ''
  }me gustaría solicitar una cita de ${area} (preferencia de horario: ${time}).`

  return (
    <div className="h-full w-full overflow-y-auto flex flex-col justify-start lg:justify-center bg-[#16222E] text-[#F4F6F8] px-5 sm:px-12 lg:px-16 pt-6 pb-24 lg:py-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="text-left sm:text-center mb-6 sm:mb-8">
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.22em] text-[#D4A373]">
            Paso 05 · Solicitud de cita
          </span>
          <h2 className="mt-1.5 text-2xl sm:text-4xl font-semibold">
            Tu pase de consulta directa
          </h2>
          <p className="mt-2 text-xs sm:text-base text-[#B8C4D0]">
            Confirma los detalles y envía tu solicitud directamente por WhatsApp
            al {WHATSAPP_DISPLAY}.
          </p>
        </div>

        <div className="bg-[#F4F6F8] text-[#16222E] rounded-3xl p-5 sm:p-9 shadow-2xl grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7">
          <div className="md:col-span-7 space-y-5">
            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#526273] mb-2.5">
                Área de consulta
              </label>
              <div className="flex flex-wrap gap-2">
                {SPECIALTIES.map((s) => {
                  const active = area === s.title
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setArea(s.title)}
                      className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#16222E] text-white shadow-sm'
                          : 'bg-white text-[#16222E] border border-[#16222E]/12 hover:border-[#5C7A99]'
                      }`}
                    >
                      {active && <Check className="w-3 h-3 text-[#D4A373]" />}
                      <span>{s.title}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#526273] mb-2.5">
                Preferencia de horario
              </label>
              <div className="flex flex-wrap gap-2">
                {TIMES.map((t) => {
                  const active = time === t
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setTime(t)}
                      className={`px-4 py-2 rounded-full text-xs font-medium transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                        active
                          ? 'bg-[#D4A373] text-[#16222E] font-semibold'
                          : 'bg-white text-[#16222E] border border-[#16222E]/12'
                      }`}
                    >
                      <CalendarClock className="w-3.5 h-3.5" />
                      <span>{t}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="demo2-name"
                className="block text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#526273] mb-2"
              >
                Tu nombre (opcional)
              </label>
              <input
                id="demo2-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ej. Camilo Restrepo"
                className="w-full px-4 py-3 rounded-xl bg-white border border-[#16222E]/15 text-sm focus:outline-none focus:border-[#5C7A99]"
              />
            </div>
          </div>

          {/* Right Ticket Summary */}
          <div className="md:col-span-5 bg-[#16222E] text-[#F4F6F8] rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4A373] font-semibold">
                Resumen de solicitud
              </p>
              <p className="mt-3 font-serif italic text-sm sm:text-base text-[#E2E8F0] leading-relaxed bg-white/6 p-4 rounded-xl border border-white/10">
                “{message}”
              </p>
            </div>

            <div className="mt-5 sm:mt-6">
              <motion.a
                href={buildWhatsAppUrl(message)}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-[#D4A373] text-[#16222E] font-semibold text-sm hover:bg-[#DFB68C] transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar por WhatsApp</span>
              </motion.a>
              <p className="mt-2.5 text-center text-[11px] text-[#8FA1B3]">
                Línea directa: +57 {WHATSAPP_DISPLAY}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
