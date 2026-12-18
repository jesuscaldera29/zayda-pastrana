export const ZONES = [
  {
    id: 'cabeza',
    label: 'Cabeza',
    text: 'Pensamientos que no paran, presión o pesadez. Cuando la mente va muy rápido, el cuerpo suele quedarse en modo "alerta".',
  },
  {
    id: 'garganta',
    label: 'Garganta',
    text: 'Un nudo o dificultad para tragar suele aparecer cuando guardamos algo que no hemos podido decir o llorar.',
  },
  {
    id: 'hombros',
    label: 'Hombros y espalda',
    text: 'Cargar con muchas responsabilidades o preocupaciones se refleja con frecuencia en tensión muscular sostenida.',
  },
  {
    id: 'pecho',
    label: 'Pecho',
    text: 'Opresión, palpitaciones o sensación de falta de aire son respuestas comunes del cuerpo ante el miedo o la tristeza intensa.',
  },
  {
    id: 'estomago',
    label: 'Estómago',
    text: 'Nervios, vacío o náuseas: el estómago es muy sensible a las emociones. Por eso hablamos de "un nudo" o "mariposas".',
  },
]

export const EMOTIONS = [
  {
    id: 'ansiedad',
    label: 'Miedo o ansiedad',
    hint: 'Sensación de peligro o de que algo va a salir mal.',
    explain:
      'La ansiedad es el sistema de alarma del cuerpo funcionando de más. No significa que algo esté mal contigo: significa que estás intentando protegerte.',
    specialtyId: 'depresion-ansiedad',
  },
  {
    id: 'tristeza',
    label: 'Tristeza o vacío',
    hint: 'Pesadez, desgano o ganas de llorar.',
    explain:
      'La tristeza pide pausa y compañía. Reconocerla es el primer paso para que deje de pesar en soledad.',
    specialtyId: 'depresion-ansiedad',
  },
  {
    id: 'agotamiento',
    label: 'Agotamiento',
    hint: 'Cansancio que el descanso no resuelve.',
    explain:
      'El agotamiento emocional aparece cuando damos más de lo que podemos recuperar. Es una señal, no una debilidad.',
    specialtyId: 'crecimiento',
  },
  {
    id: 'enojo',
    label: 'Enojo o frustración',
    hint: 'Irritación, tensión o impaciencia.',
    explain:
      'El enojo suele proteger algo que nos duele o que necesitamos. Entender qué hay debajo cambia la forma de manejarlo.',
    specialtyId: 'familiar',
  },
  {
    id: 'soledad',
    label: 'Soledad o distancia',
    hint: 'Sentirte lejos de alguien, incluso estando cerca.',
    explain:
      'Sentirse solo/a dentro de una relación es más común de lo que se habla, y tiene camino de reparación.',
    specialtyId: 'pareja',
  },
  {
    id: 'culpa',
    label: 'Culpa o vergüenza',
    hint: 'Sentir que no eres suficiente o que fallaste.',
    explain:
      'La culpa y la vergüenza pesan mucho más cuando se guardan en silencio. Hablarlas les quita fuerza.',
    specialtyId: 'crecimiento',
  },
  {
    id: 'confusion',
    label: 'Confusión',
    hint: 'No saber bien qué sientes ni qué necesitas.',
    explain:
      'No saber qué se siente también es información. Poner palabras de a poco ayuda a ordenar el panorama.',
    specialtyId: 'jovenes',
  },
]

export const ANCHOR_STEPS = [
  { count: 5, title: 'Mira a tu alrededor', prompt: 'Nombra 5 cosas que puedas ver ahora mismo.' },
  { count: 4, title: 'Toca', prompt: 'Siente 4 cosas: tu ropa, la superficie donde estás, tus manos...' },
  { count: 3, title: 'Escucha', prompt: 'Identifica 3 sonidos, cercanos o lejanos.' },
  { count: 2, title: 'Huele', prompt: 'Nota 2 olores, o recuerda dos olores que te gusten.' },
  { count: 1, title: 'Una frase amable', prompt: 'Dite algo gentil: "Lo estoy haciendo lo mejor que puedo".' },
]

// IMPORTANTE: confirmar estos recursos con la clienta antes de publicar.
export const CRISIS_RESOURCES = [
  { label: 'Emergencias (Colombia)', value: '123' },
  { label: 'Línea de salud mental (MinSalud)', value: '192, opción 4' },
]

export const DISCLAIMER =
  'Este es un ejercicio de bienestar. No es un tratamiento, un diagnóstico ni reemplaza una consulta psicológica.'

export const STEP_BG = [
  '#0E1B26',
  '#10202D',
  '#12263A',
  '#15303F',
  '#1B3B45',
  '#274A48',
  '#F6EFE6',
]
