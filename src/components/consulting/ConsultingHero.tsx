'use client'

import Image from 'next/image'
import { ChevronDown } from 'lucide-react'
import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { HeroReveal } from '@/components/consulting/motion'
import { HOME_IMAGES } from '@/lib/marketing'

export function ConsultingHero() {
  const scrollToEnfoque = () => {
    document.querySelector('#enfoque')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="inicio"
      className="relative min-h-[100svh] overflow-hidden bg-ink text-ivory"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 70% 20%, rgba(47, 111, 237, 0.12), transparent 60%)',
        }}
        aria-hidden
      />
      <div className="container-padding relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1fr_minmax(280px,380px)] lg:gap-16">
          <div className="max-w-3xl">
            <HeroReveal>
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral">
                Nixon López
              </p>
              <p className="mt-3 text-sm font-medium tracking-wide text-ivory/80 sm:text-base">
                AI Consultant · Entrepreneur · Founder
              </p>
            </HeroReveal>

            <HeroReveal delay={0.08}>
              <h1 className="font-serif mt-8 text-[2.35rem] leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.35rem]">
                El futuro de los negocios no se espera.{' '}
                <span className="text-ivory/90">Se construye.</span>
              </h1>
            </HeroReveal>

            <HeroReveal delay={0.14}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg">
                Consultor en inteligencia artificial aplicada a empresas. Diseño estrategias y
                soluciones inteligentes para transformar procesos, optimizar operaciones y descubrir
                nuevas oportunidades de crecimiento.
              </p>
            </HeroReveal>

            <HeroReveal delay={0.2} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <BookConsultationButton>Solicitar consultoría gratuita</BookConsultationButton>
              <button
                type="button"
                onClick={scrollToEnfoque}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 px-2 text-sm font-medium text-ivory/80 transition hover:text-ivory"
              >
                Conocer mi enfoque
                <ChevronDown className="h-4 w-4" aria-hidden />
              </button>
            </HeroReveal>

            <HeroReveal delay={0.26}>
              <p className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-mineral">
                15 minutos · Sin compromiso
              </p>
            </HeroReveal>
          </div>

          <HeroReveal delay={0.12} className="relative mx-auto w-full max-w-sm lg:max-w-none lg:justify-self-end">
            <div className="relative aspect-[3/4] overflow-hidden border border-ivory/10 bg-ink-muted">
              <Image
                src={HOME_IMAGES.hero}
                alt="Nixon López, consultor en inteligencia artificial"
                fill
                priority
                sizes="(max-width: 1024px) 85vw, 380px"
                className="object-cover object-top grayscale-[0.15] contrast-[1.02]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80"
                aria-hidden
              />
            </div>
          </HeroReveal>
        </div>
      </div>
    </section>
  )
}