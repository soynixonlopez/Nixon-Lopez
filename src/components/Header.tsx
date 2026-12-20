'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, ArrowRight } from 'lucide-react'
import { BookConsultationButton } from '@/components/consulting/BookConsultationButton'
import { useOptionalCalendlyBooking, openCalendlyFallback } from '@/components/consulting/CalendlyBookingProvider'
import { SiteControls } from '@/components/SiteControls'
import { CONSULTING_NAV } from '@/lib/consulting-brand'

const Header = () => {
  const pathname = usePathname()
  const onHome = pathname === '/'
  const calendly = useOptionalCalendlyBooking()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      if (pathname !== '/') {
        window.location.href = `/${href}`
        setIsMenuOpen(false)
        return
      }
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
        setIsMenuOpen(false)
        return
      }
      window.location.hash = href.slice(1)
      setIsMenuOpen(false)
    } else {
      window.location.href = href
    }
  }

  const solid = isScrolled || isMenuOpen || !onHome

  const shell = solid
    ? 'bg-ivory/95 text-ink border-b border-ink/10 backdrop-blur-md'
    : 'bg-transparent text-ivory border-b border-transparent'

  const linkClass = solid
    ? 'text-sm font-medium text-mineral-dark hover:text-ink transition-colors'
    : 'text-sm font-medium text-ivory/75 hover:text-ivory transition-colors'

  const mobileNavBtn = calendly ? (
    <BookConsultationButton variant={solid ? 'ghost' : 'primary'} fullWidth showArrow={false}>
      Agendar consultoría
    </BookConsultationButton>
  ) : (
    <button
      type="button"
      onClick={openCalendlyFallback}
      className="inline-flex min-h-[48px] w-full items-center justify-center bg-accent px-6 py-3 text-sm font-semibold text-white"
    >
      Agendar consultoría
    </button>
  )

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 safe-area-header ${shell}`}>
      <div className="container-padding mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 md:h-[4.5rem]">
        <Link
          href="/"
          className={`shrink-0 text-xs font-bold uppercase tracking-[0.22em] sm:text-[13px] ${solid ? 'text-ink' : 'text-ivory'}`}
        >
          Nixon López
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Principal">
          {CONSULTING_NAV.map((item) => (
            <button
              key={item.href}
              type="button"
              onClick={() => scrollToSection(item.href)}
              className={linkClass}
            >
              {item.name}
            </button>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <SiteControls compact />
          <div className="hidden md:block">
            {calendly ? (
              <BookConsultationButton
                variant={solid ? 'ghost' : 'secondary'}
                className="!min-h-[44px] !px-5 !py-2.5 !text-sm"
                showArrow={false}
              >
                Agendar consultoría
              </BookConsultationButton>
            ) : (
              <button
                type="button"
                onClick={openCalendlyFallback}
                className={`inline-flex min-h-[44px] items-center justify-center px-5 py-2.5 text-sm font-semibold ${solid ? 'border border-ink/15 text-ink' : 'border border-ivory/25 text-ivory'}`}
              >
                Agendar consultoría
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`flex h-11 w-11 items-center justify-center lg:hidden ${solid ? 'text-ink' : 'text-ivory'}`}
            aria-label={isMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {isMenuOpen ? (
        <div className="fixed inset-0 z-[80] lg:hidden" role="dialog" aria-modal="true">
          <button
            type="button"
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            aria-label="Cerrar menú"
            onClick={() => setIsMenuOpen(false)}
          />
          <nav className="absolute inset-y-0 right-0 flex w-[min(22rem,100%)] flex-col bg-ivory text-ink shadow-2xl">
            <div className="flex items-center justify-between border-b border-ink/10 px-5 py-4">
              <p className="text-xs font-bold uppercase tracking-[0.2em]">Menú</p>
              <button
                type="button"
                onClick={() => setIsMenuOpen(false)}
                aria-label="Cerrar"
                className="flex h-10 w-10 items-center justify-center border border-ink/10"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-4 py-4">
              {CONSULTING_NAV.map((item) => (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollToSection(item.href)}
                  className="flex w-full items-center justify-between border-b border-ink/5 py-4 text-left text-base font-medium"
                >
                  {item.name}
                  <ArrowRight className="h-4 w-4 opacity-30" aria-hidden />
                </button>
              ))}
            </div>
            <div className="border-t border-ink/10 p-4">{mobileNavBtn}</div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

export default Header