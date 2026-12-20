'use client'

import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { Reveal } from '@/components/consulting/motion'
import { CONSULTING_EXPERTISE } from '@/lib/consulting-brand'

export function ConsultingExpertise() {
  return (
    <section id="soluciones" className="bg-ivory py-24 text-ink sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral-dark">
            Soluciones
          </p>
          <h2 className="font-serif mt-4 text-3xl leading-tight sm:text-4xl">
            De la oportunidad a la implementación.
          </h2>
        </Reveal>

        <div className="mt-16 space-y-0 divide-y divide-ink/10 border-y border-ink/10">
          {CONSULTING_EXPERTISE.map((item, i) => (
            <Reveal key={item.index} delay={i * 0.06} className="grid gap-6 py-10 sm:grid-cols-12 sm:gap-8 sm:py-12">
              <p className="font-serif text-4xl text-ink/20 sm:col-span-2 sm:text-5xl">{item.index}</p>
              <div className="sm:col-span-4">
                <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{item.title}</h3>
              </div>
              <p className="text-base leading-relaxed text-mineral-dark sm:col-span-6 sm:text-lg">
                {item.body}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-relaxed text-mineral-dark">
            Conozcamos tu proyecto, identifiquemos oportunidades y exploremos cómo la inteligencia
            artificial puede potenciar tu empresa.
          </p>
          <BookConsultationButton variant="ghost">Solicitar consultoría gratuita</BookConsultationButton>
        </Reveal>
      </div>
    </section>
  )
}