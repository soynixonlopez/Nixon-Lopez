'use client'

import { ArrowRight } from 'lucide-react'
import {
  openCalendlyFallback,
  useOptionalCalendlyBooking,
} from '@/components/consulting/CalendlyBookingProvider'

type Props = {
  label?: string
  layout?: 'row' | 'column'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  fullWidthMobile?: boolean
}

const sizeClasses = {
  sm: 'text-sm px-4 py-3 min-h-[48px]',
  md: 'text-sm sm:text-base px-5 py-3.5 min-h-[48px]',
  lg: 'text-base px-6 py-4 min-h-[52px]',
}

/** CTA público: consultoría gratuita vía Calendly (sin cotizador). */
export function CtaButtons({
  label = 'Solicitar consultoría gratuita',
  layout = 'row',
  size = 'md',
  className = '',
  fullWidthMobile = true,
}: Props) {
  const calendly = useOptionalCalendlyBooking()
  const layoutClass = layout === 'column' ? 'flex-col' : 'flex-col sm:flex-row'
  const widthClass = fullWidthMobile ? 'w-full sm:w-auto' : ''

  const onClick = () => {
    if (calendly) calendly.openBooking()
    else openCalendlyFallback()
  }

  return (
    <div className={`flex ${layoutClass} gap-3 ${className}`}>
      <button
        type="button"
        onClick={onClick}
        className={`inline-flex items-center justify-center gap-2 bg-accent font-semibold text-white transition hover:bg-accent-light active:scale-[0.98] ${sizeClasses[size]} ${widthClass}`}
      >
        {label}
        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
      </button>
    </div>
  )
}