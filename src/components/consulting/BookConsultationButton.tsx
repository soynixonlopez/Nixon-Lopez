'use client'

import { ArrowRight } from 'lucide-react'
import { useCalendlyBooking } from '@/components/consulting/CalendlyBookingProvider'

type Variant = 'primary' | 'secondary' | 'ghost'

type Props = {
  children: React.ReactNode
  variant?: Variant
  className?: string
  showArrow?: boolean
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent-light border border-transparent shadow-[0_1px_0_rgba(255,255,255,0.08)_inset]',
  secondary:
    'border border-ivory/25 bg-transparent text-ivory hover:border-ivory/50 hover:bg-ivory/5',
  ghost:
    'border border-ink/15 bg-transparent text-ink hover:border-ink/30 hover:bg-ink/[0.03]',
}

export function BookConsultationButton({
  children,
  variant = 'primary',
  className = '',
  showArrow = true,
  fullWidth = false,
}: Props) {
  const { openBooking } = useCalendlyBooking()

  return (
    <button
      type="button"
      onClick={openBooking}
      className={`inline-flex min-h-[48px] items-center justify-center gap-2 px-6 py-3 text-sm font-semibold tracking-wide transition active:scale-[0.98] sm:text-[15px] ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      <span>{children}</span>
      {showArrow ? <ArrowRight className="h-4 w-4 shrink-0" aria-hidden /> : null}
    </button>
  )
}