export const WHATSAPP_NUMBER = '573112006363'
export const WHATSAPP_DISPLAY = '311 200 6363'

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
}

export const SPECIALTIES = [
  {
    id: 'pareja',
    title: 'Terapia de pareja',
    shortDesc: 'Comunicación, conflictos y relaciones.',
    tagline: 'Volver a escucharse sin herirse',
    fullDesc:
      'Un espacio neutral y respetuoso para abordar crisis, mejorar la comunicación afectiva, reconstruir la confianza y tomar decisiones conscientes sobre el vínculo.',
    highlights: [
      'Herramientas para conversaciones difíciles sin desgaste',
      'Manejo de celos, distancia emocional o rutinas',
      'Acuerdos saludables y proyectos en común',
    ],
    whatsappMessage:
      'Hola Zayda, me gustaría solicitar información para agendar una consulta de Terapia de pareja.',
  },
  {
    id: 'jovenes',
    title: 'Psicología para jóvenes',
    shortDesc: 'Autoestima, emociones y dificultades personales.',
    tagline: 'Acompañamiento en una etapa de grandes cambios',
    fullDesc:
      'Orientación cercana para adolescentes y jóvenes adultos que atraviesan dudas sobre su identidad, presión académica o social, inseguridad y manejo emocional.',
    highlights: [
      'Fortalecimiento de la autoestima y seguridad personal',
      'Gestión de estrés, frustración y cambios vitales',
      'Construcción de límites sanos en sus relaciones',
    ],
    whatsappMessage:
      'Hola Zayda, quisiera solicitar información sobre Psicología para jóvenes.',
  },
  {
    id: 'depresion-ansiedad',
    title: 'Depresión y ansiedad',
    shortDesc: 'Acompañamiento emocional.',
    tagline: 'No tienes que cargar con esto en silencio',
    fullDesc:
      'Intervención clínica compasiva y estructurada para comprender lo que estás sintiendo, regular la sobrecarga mental y recuperar progresivamente tu bienestar diario.',
    highlights: [
      'Estrategias prácticas para momentos de crisis o bloqueo',
      'Comprensión profunda del agotamiento emocional',
      'Seguimiento respetuoso a tu propio ritmo',
    ],
    whatsappMessage:
      'Hola Zayda, me gustaría agendar una cita de acompañamiento para depresión y/o ansiedad.',
  },
  {
    id: 'infantil',
    title: 'Psicología infantil',
    shortDesc: 'Atención a niños y niñas.',
    tagline: 'Cuidado emocional desde los primeros años',
    fullDesc:
      'Evaluación y acompañamiento adaptado al mundo emocional de niños y niñas, trabajando de la mano con madres, padres o cuidadores para su desarrollo integral.',
    highlights: [
      'Regulación emocional, miedos y adaptación escolar',
      'Pautas claras y amorosas para padres y cuidadores',
      'Espacio lúdico, seguro y libre de presiones',
    ],
    whatsappMessage:
      'Hola Zayda, busco información para agendar una consulta de Psicología infantil.',
  },
  {
    id: 'familiar',
    title: 'Orientación familiar',
    shortDesc: 'Convivencia y relaciones familiares.',
    tagline: 'Transformar la convivencia en el hogar',
    fullDesc:
      'Acompañamiento orientado a mejorar la dinámica en casa, resolver tensiones entre generaciones y fortalecer los lazos de respeto, escucha y cuidado mutuo.',
    highlights: [
      'Mediación en conflictos de convivencia cotidiana',
      'Fortalecimiento de la comunicación entre padres e hijos',
      'Acompañamiento en cambios o duelos familiares',
    ],
    whatsappMessage:
      'Hola Zayda, me interesa solicitar una cita de Orientación familiar.',
  },
  {
    id: 'crecimiento',
    title: 'Crecimiento personal',
    shortDesc: 'Autoestima y bienestar emocional.',
    tagline: 'Invertir en tu claridad y bienestar interior',
    fullDesc:
      'Un proceso terapéutico enfocado en el autoconocimiento, el reconocimiento de patrones que hoy te limitan y el desarrollo de una relación más amable contigo mismo.',
    highlights: [
      'Autoconocimiento profundo y toma de decisiones',
      'Superación de la autoexigencia y culpa constante',
      'Construcción de hábitos emocionales sostenibles',
    ],
    whatsappMessage:
      'Hola Zayda, quisiera agendar una sesión enfocada en Crecimiento personal.',
  },
]

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Primer contacto',
    description:
      'Escríbenos directamente por WhatsApp o usa el asistente de esta página para indicarnos el motivo de tu consulta.',
  },
  {
    number: '02',
    title: 'Definimos tu espacio',
    description:
      'Coordinamos el día, la hora y la modalidad que mejor se ajusten a tu disponibilidad y a tus necesidades.',
  },
  {
    number: '03',
    title: 'Iniciamos tu proceso',
    description:
      'Nos encontramos en un entorno confidencial, cálido y libre de juicios para empezar a trabajar en tu bienestar.',
  },
]

export const FAQS = [
  {
    question: '¿Cómo solicito una cita?',
    answer:
      'Todas las citas se coordinan directamente por WhatsApp al 311 200 6363. Puedes hacer clic en cualquiera de los botones de esta página o usar el asistente de agendamiento para enviar tu solicitud en segundos.',
  },
  {
    question: '¿La información que comparto es confidencial?',
    answer:
      'Absolutamente. Todo proceso psicológico se rige por el secreto profesional y la ética clínica. Tu historia, tus motivos de consulta y lo conversado en sesión permanecen bajo estricta reserva.',
  },
  {
    question: '¿Necesito saber exactamente qué tengo antes de consultar?',
    answer:
      'No. Muchas personas llegan sintiendo malestar, cansancio emocional o dudas sin tener una etiqueta clara. En el primer encuentro exploramos juntos lo que estás viviendo para definir el mejor camino.',
  },
  {
    question: '¿Cómo funciona la atención para niños o jóvenes menores de edad?',
    answer:
      'En el caso de niños, niñas y adolescentes, el proceso inicia con una coordinación previa junto a sus padres o acudientes legales para conocer el contexto y garantizar un acompañamiento seguro.',
  },
]
