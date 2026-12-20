'use client'

import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { Reveal } from '@/components/consulting/motion'

export function ConsultingFinalCta() {
  return (
    <section className="border-t border-ivory/10 bg-ink py-28 text-ivory sm:py-36">
      <div className="container-padding mx-auto max-w-3xl text-center">
        <Reveal>
          <h2 className="font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl">
            Tu empresa tiene un siguiente nivel. Hablemos de cómo llegar.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ivory/75 sm:text-lg">
            Reserva una sesión estratégica gratuita de 15 minutos. Conozcamos tu proyecto,
            conversemos sobre tus desafíos e identifiquemos oportunidades para potenciar tu empresa
            mediante inteligencia artificial.
          </p>
          <p className="mt-4 text-sm text-mineral">
            Tu próximo avance empresarial puede comenzar con una conversación.
          </p>
          <div className="mt-10 flex justify-center">
            <BookConsultationButton fullWidth className="sm:min-w-[280px]">
              Agendar mi consultoría gratuita
            </BookConsultationButton>
          </div>
          <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-mineral">
            15 minutos · Sin compromiso · Directamente conmigo
          </p>
        </Reveal>
      </div>
    </section>
  )
}