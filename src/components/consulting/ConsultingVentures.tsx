'use client'

import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/consulting/motion'
import { CONSULTING_VENTURES } from '@/lib/consulting-brand'

export function ConsultingVentures() {
  return (
    <section className="bg-ivory py-24 text-ink sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral-dark">
            Emprendimiento
          </p>
          <h2 className="font-serif mt-4 text-3xl leading-tight sm:text-4xl">
            No solamente asesoro empresas. También construyo las mías.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {CONSULTING_VENTURES.map((v, i) => (
            <Reveal key={v.name} delay={i * 0.08}>
              <a
                href={v.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col border border-ink/10 bg-white transition hover:border-accent/30"
              >
                <div className="relative aspect-[16/9] overflow-hidden bg-ink/5">
                  <Image
                    src={v.image}
                    alt={v.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                    {v.role}
                  </p>
                  <h3 className="font-serif mt-2 text-2xl">{v.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-mineral-dark sm:text-base">
                    {v.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent">
                    Visitar sitio
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}