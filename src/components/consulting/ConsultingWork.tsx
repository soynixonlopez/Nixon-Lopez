'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { Reveal } from '@/components/consulting/motion'
import type { CaseStudy } from '@/lib/case-studies'

type Props = { cases: CaseStudy[] }

export function ConsultingWork({ cases }: Props) {
  return (
    <section id="proyectos" className="border-t border-ivory/10 bg-ink py-24 text-ivory sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <Reveal className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral">
              Proyectos
            </p>
            <h2 className="font-serif mt-4 text-3xl leading-tight sm:text-4xl">
              Ideas que se convierten en soluciones.
            </h2>
          </div>
          <Link
            href="/proyectos"
            className="inline-flex items-center gap-2 text-sm font-medium text-ivory/80 transition hover:text-ivory"
          >
            Ver portafolio completo
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Reveal>

        <div className="mt-16 space-y-20 sm:space-y-28">
          {cases.slice(0, 4).map((item, i) => (
            <Reveal key={item.slug} delay={i * 0.05}>
              <article
                className={`grid gap-8 lg:grid-cols-2 lg:gap-12 ${i % 2 === 1 ? 'lg:[&>*:first-child]:order-2' : ''}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden border border-ivory/10 bg-ink-muted">
                  <Image
                    src={item.image}
                    alt={`Proyecto ${item.company}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top transition duration-700 hover:scale-[1.02]"
                  />
                </div>
                <div className="flex flex-col justify-center">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-mineral">
                    {item.industry}
                  </p>
                  <h3 className="font-serif mt-3 text-2xl sm:text-3xl">{item.company}</h3>
                  <dl className="mt-6 space-y-4 text-sm leading-relaxed text-ivory/75 sm:text-base">
                    <div>
                      <dt className="font-semibold text-ivory">Contexto</dt>
                      <dd className="mt-1">{item.positioning ?? item.industry}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ivory">Reto</dt>
                      <dd className="mt-1">{item.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ivory">Enfoque</dt>
                      <dd className="mt-1">{item.solution}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-ivory">Resultado</dt>
                      <dd className="mt-1">{item.result}</dd>
                    </div>
                  </dl>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="border border-ivory/15 px-2.5 py-1 text-xs text-ivory/70"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  {item.demoUrl ? (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-accent-light hover:underline"
                    >
                      Sitio en vivo
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20 border-t border-ivory/10 pt-12 text-center sm:pt-16">
          <p className="text-sm text-ivory/70">
            15 minutos · Sin compromiso · Conversación estratégica
          </p>
          <div className="mt-6 flex justify-center">
            <BookConsultationButton>Agenda una sesión de 15 minutos</BookConsultationButton>
          </div>
        </Reveal>
      </div>
    </section>
  )
}