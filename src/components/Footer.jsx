import { MessageCircle, ShieldCheck } from 'lucide-react'
import { WHATSAPP_DISPLAY, buildWhatsAppUrl } from '../data/psychologistData'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#EDE7DD] border-t border-[#1F3A32]/10 py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <p className="font-serif text-2xl text-[#1F3A32]">Zayda Pastrana</p>
          <p className="text-xs uppercase tracking-[0.2em] text-[#5E6763] mt-1">
            Psicología Clínica y Acompañamiento Emocional
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-[#5E6763]">
            <ShieldCheck className="w-4 h-4 text-[#4A6B5D]" />
            <span>Atención profesional bajo estricta confidencialidad.</span>
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <a
            href={buildWhatsAppUrl(
              'Hola Zayda, me gustaría recibir información para agendar una consulta.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#1F3A32] text-[#F7F4EF] text-sm font-medium hover:bg-[#2B4D43] transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#C67D5C]" />
            <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-[#1F3A32]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#5E6763]">
        <p>© {year} Zayda Pastrana · Todos los derechos reservados.</p>
        <p>Solicitud de citas exclusivamente vía WhatsApp.</p>
      </div>
    </footer>
  )
}
