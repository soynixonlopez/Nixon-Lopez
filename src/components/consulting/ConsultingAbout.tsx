'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/consulting/motion'
import { CONSULTING_ABOUT_BULLETS } from '@/lib/consulting-brand'
import { ABOUT_SOCIAL, HOME_IMAGES } from '@/lib/marketing'

export function ConsultingAbout() {
  return (
    <section id="sobre-mi" className="border-t border-ivory/10 bg-ink py-24 text-ivory sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative aspect-[4/5] max-w-md overflow-hidden border border-ivory/10">
              <Image
                src={HOME_IMAGES.about}
                alt="Nixon López"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral">
              Sobre mí
            </p>
            <h2 className="font-serif mt-4 text-3xl leading-tight sm:text-4xl">
              Soy Nixon. Me interesa lo que sucede cuando los negocios y la tecnología se encuentran.
            </h2>
            <div className="mt-6 space-y-5 text-base leading-relaxed text-ivory/75 sm:text-lg">
              <p>
                Soy consultor y emprendedor con base en Panamá. He pasado años entre código,
                aulas, proyectos para clientes y empresas propias. Eso me enseñó que la tecnología
                solo importa cuando mejora una decisión, un proceso o la experiencia de alguien que
                paga.
              </p>
              <p>
                Hoy me enfoco en inteligencia artificial aplicada: estrategia, automatización y
                sistemas que el equipo puede usar sin depender de un manual de cien páginas.
              </p>
            </div>
            <ul className="mt-8 space-y-3">
              {CONSULTING_ABOUT_BULLETS.map((b) => (
                <li key={b} className="flex gap-3 text-sm text-ivory/80 sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-4">
              {ABOUT_SOCIAL.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-ivory/70 underline-offset-4 hover:text-ivory hover:underline"
                >
                  {s.label}
                </Link>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}