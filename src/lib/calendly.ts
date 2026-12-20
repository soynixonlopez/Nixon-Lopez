/** Reserva de consultoría — URL centralizada (configurar en .env.local). */
export const CALENDLY_BOOKING_URL =
  process.env.NEXT_PUBLIC_CALENDLY_URL?.trim() ||
  'https://calendly.com/YOUR_USERNAME/consultoria-15-minutos'

export const CALENDLY_PREFACE = {
  title: 'Consultoría estratégica gratuita',
  lead:
    '15 minutos para conocer tu empresa, entender tus desafíos y explorar oportunidades de aplicación de inteligencia artificial.',
  topics: [
    'Tu negocio y los retos actuales.',
    'Oportunidades concretas para aplicar IA.',
    'Automatización y soluciones inteligentes posibles.',
    'Próximos pasos, si tiene sentido avanzar.',
  ],
  disclaimer: 'Sin pago. Sin compromiso. No prometemos resultados garantizados en esta primera conversación.',
} as const