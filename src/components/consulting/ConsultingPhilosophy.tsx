'use client'

import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { Reveal } from '@/components/consulting/motion'

export function ConsultingPhilosophy() {
  return (
    <section id="enfoque" className="border-t border-ivory/10 bg-ink py-24 sm:py-32">
      <div className="container-padding mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-mineral">
              Enfoque
            </p>
            <h2 className="font-serif mt-4 text-3xl leading-tight text-ivory sm:text-4xl lg:text-[2.75rem]">
              La inteligencia artificial no es el objetivo. Lo que una empresa puede llegar a ser
              con ella, sí.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-6 lg:col-start-7" delay={0.08}>
            <div className="space-y-6 text-base leading-relaxed text-ivory/75 sm:text-lg">
              <p>
                Trabajo con líderes y equipos que ya tienen un negocio real: operaciones, clientes,
                presión de tiempo y decisiones que no admiten humo tecnológico. La IA entra cuando
                aclara un cuello de botella, mejora una decisión o abre capacidad que antes no
                existía.
              </p>
              <p>
                No vendo herramientas por moda. Primero entiendo el modelo, los datos disponibles y
                el costo de no cambiar. Después diseño un camino proporcional: pruebas controladas,
                métricas honestas y despliegue que el equipo pueda sostener.
              </p>
              <p className="border-l-2 border-accent/60 pl-5 text-ivory/90">
                Tecnología al servicio del negocio: menos fricción operativa, más claridad
                estratégica y ventajas que se notan en el día a día.
              </p>
            </div>
            <div className="mt-10">
              <BookConsultationButton variant="secondary">Agenda una sesión de 15 minutos</BookConsultationButton>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}