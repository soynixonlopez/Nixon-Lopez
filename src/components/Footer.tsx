'use client'

import Link from 'next/link'
import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { useOptionalCalendlyBooking, openCalendlyFallback } from '@/components/consulting/CalendlyBookingProvider'
import { CONSULTING_NAV } from '@/lib/consulting-brand'
import { CONTACT_EMAIL } from '@/lib/marketing'

const Footer = () => {
  const calendly = useOptionalCalendlyBooking()

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      window.location.href = `/${href}`
    }
  }

  return (
    <footer className="border-t border-ivory/10 bg-ink text-ivory">
      <div className="container-padding mx-auto max-w-7xl py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.22em]">Nixon López</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/65">
              Consultor en inteligencia artificial aplicada a empresas. Estrategia, automatización
              y soluciones inteligentes con criterio de negocio.
            </p>
            <div className="mt-8">
              {calendly ? (
                <BookConsultationButton variant="secondary" className="!text-sm">
                  Solicitar consultoría gratuita
                </BookConsultationButton>
              ) : (
                <button
                  type="button"
                  onClick={openCalendlyFallback}
                  className="border border-ivory/25 px-6 py-3 text-sm font-semibold text-ivory"
                >
                  Solicitar consultoría gratuita
                </button>
              )}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-7 lg:grid-cols-3">
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-mineral">Navegación</h3>
              <ul className="mt-4 space-y-2.5">
                {CONSULTING_NAV.map((link) => (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => scrollToSection(link.href)}
                      className="text-sm text-ivory/70 transition hover:text-ivory"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-mineral">Insights</h3>
              <ul className="mt-4 space-y-2.5 text-sm text-ivory/70">
                <li>
                  <Link href="/blog" className="hover:text-ivory">
                    Blog
                  </Link>
                </li>
                <li>
                  <Link href="/blog/aprende-diseno-web" className="hover:text-ivory">
                    Diseño web e IA
                  </Link>
                </li>
                <li>
                  <Link href="/proyectos" className="hover:text-ivory">
                    Proyectos
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-mineral">Contacto</h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-ivory/70 hover:text-ivory break-all"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
              <div className="mt-6 flex flex-wrap gap-4 text-sm">
                <a
                  href="https://www.linkedin.com/in/nixonlopez"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 hover:text-ivory"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.instagram.com/nixondev.ai/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ivory/60 hover:text-ivory"
                >
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Nixon López. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <Link href="/politica-de-privacidad" className="hover:text-ivory/80">
              Privacidad
            </Link>
            <Link href="/politica-de-cookies" className="hover:text-ivory/80">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer