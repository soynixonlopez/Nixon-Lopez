'use client'

import Link from 'next/link'
import {
  openCalendlyFallback,
  useOptionalCalendlyBooking,
} from '@/components/consulting/CalendlyBookingProvider'
import { blogSurface } from '@/components/blog/blog-ui'

type Props = {
  title?: string
  description?: string
  primaryLabel?: string
  secondaryHref?: string
  secondaryLabel?: string
  compact?: boolean
}

export function BlogCtaBox({
  title = '¿Quieres explorar IA en tu empresa?',
  description = 'Agenda 15 minutos sin compromiso. Conversemos sobre tu contexto y posibles oportunidades.',
  primaryLabel = 'Solicitar consultoría gratuita →',
  secondaryHref,
  secondaryLabel,
  compact = false,
}: Props) {
  const calendly = useOptionalCalendlyBooking()

  const open = () => {
    if (calendly) calendly.openBooking()
    else openCalendlyFallback()
  }

  return (
    <aside className={`${blogSurface} ${compact ? 'p-5' : 'px-6 py-8 sm:px-8'}`}>
      <p
        className={
          compact
            ? 'text-base font-bold text-slate-900 dark:text-white'
            : 'text-xl font-bold text-slate-900 dark:text-white'
        }
      >
        {title}
      </p>
      <p
        className={`mt-2 leading-relaxed text-slate-600 dark:text-slate-400 ${
          compact ? 'text-sm' : 'text-sm sm:text-base'
        }`}
      >
        {description}
      </p>
      <div className={`mt-4 flex flex-wrap gap-3 ${compact ? '' : 'mt-5'}`}>
        <button
          type="button"
          onClick={open}
          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-accent px-5 text-sm font-semibold text-white transition hover:bg-accent-light sm:w-auto"
        >
          {primaryLabel}
        </button>
        {secondaryHref && secondaryLabel ? (
          <Link
            href={secondaryHref}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition hover:border-accent/30 hover:text-accent dark:border-slate-700 dark:text-slate-200"
          >
            {secondaryLabel}
          </Link>
        ) : null}
      </div>
    </aside>
  )
}