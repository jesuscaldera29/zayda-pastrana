import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, CalendarClock, Sparkles } from 'lucide-react'
import {
  SPECIALTIES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
} from '../data/psychologistData'
import { VIEWPORT_CONFIG, fadeUp } from '../utils/motion'

const TIME_OPTIONS = [
  'En la mañana',
  'En la tarde',
  'Por definir según disponibilidad',
]

export default function AppointmentAssistant() {
  const [selectedArea, setSelectedArea] = useState(SPECIALTIES[0].title)
  const [selectedTime, setSelectedTime] = useState(TIME_OPTIONS[0])
  const [patientName, setPatientName] = useState('')

  const generatedMessage = `Hola Zayda, ${
    patientName.trim() ? `mi nombre es ${patientName.trim()} y ` : ''
  }me gustaría solicitar una cita para ${selectedArea}. Preferencia de horario: ${selectedTime}.`

  return (
    <section
      id="agendar"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-[#1F3A32] text-[#F7F4EF] relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-[#C67D5C]/12 blur-3xl"
      />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#C67D5C] font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Agenda tu espacio</span>
          </span>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#F7F4EF]">
            Solicita tu cita por WhatsApp
          </h2>
          <p className="mt-4 text-[#F7F4EF]/80 text-base sm:text-lg">
            Prepara tu solicitud en 2 clics y envíala directamente a la línea
            de atención ({WHATSAPP_DISPLAY}).
          </p>
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_CONFIG}
          className="bg-[#F7F4EF] text-[#1C2522] rounded-3xl p-6 sm:p-10 shadow-2xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Form Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F3A32] mb-3">
                  1. ¿Cuál es el motivo de tu consulta?
                </label>
                <div className="flex flex-wrap gap-2">
                  {SPECIALTIES.map((area) => {
                    const active = selectedArea === area.title
                    return (
                      <motion.button
                        key={area.id}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedArea(area.title)}
                        className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#1F3A32] text-[#F7F4EF] shadow-sm'
                            : 'bg-[#EDE7DD] text-[#1C2522] hover:bg-[#E2D9CB]'
                        }`}
                      >
                        {area.title}
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#1F3A32] mb-3">
                  2. Preferencia de horario
                </label>
                <div className="flex flex-wrap gap-2">
                  {TIME_OPTIONS.map((time) => {
                    const active = selectedTime === time
                    return (
                      <motion.button
                        key={time}
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => setSelectedTime(time)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                          active
                            ? 'bg-[#C67D5C] text-white shadow-sm'
                            : 'bg-[#EDE7DD] text-[#1C2522] hover:bg-[#E2D9CB]'
                        }`}
                      >
                        <CalendarClock className="w-3.5 h-3.5" />
                        <span>{time}</span>
                      </motion.button>
                    )
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="patient-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#1F3A32] mb-2"
                >
                  3. Tu nombre (opcional)
                </label>
                <input
                  id="patient-name"
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Ej. Laura Gómez"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-[#1F3A32]/15 text-sm text-[#1C2522] placeholder:text-[#5E6763]/60 focus:outline-none focus:border-[#C67D5C] transition-colors"
                />
              </div>
            </div>

            {/* Live Preview & Submit */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#EDE7DD]/70 rounded-2xl p-6 border border-[#1F3A32]/10">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-widest text-[#5E6763]">
                  Vista previa de tu mensaje
                </span>
                <p className="mt-3 text-sm sm:text-base text-[#1F3A32] leading-relaxed italic font-serif bg-white/80 p-4 rounded-xl border border-[#1F3A32]/8">
                  “{generatedMessage}”
                </p>
              </div>

              <div className="mt-6">
                <motion.a
                  href={buildWhatsAppUrl(generatedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#1F3A32] text-[#F7F4EF] font-medium text-sm sm:text-base hover:bg-[#2B4D43] transition-colors shadow-md"
                >
                  <MessageCircle className="w-5 h-5 text-[#C67D5C]" />
                  <span>Enviar solicitud por WhatsApp</span>
                </motion.a>
                <p className="mt-3 text-center text-xs text-[#5E6763]">
                  Atención directa al {WHATSAPP_DISPLAY} • Colombia
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
