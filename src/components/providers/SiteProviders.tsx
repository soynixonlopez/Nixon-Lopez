'use client'

import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'
import { CalendlyBookingProvider } from '@/components/consulting/CalendlyBookingProvider'
import { LocaleProvider } from '@/i18n/LocaleProvider'
import { ThemeProvider } from '@/components/providers/ThemeProvider'
import { GooglePageTranslate } from '@/components/i18n/GooglePageTranslate'
import type { Locale } from '@/i18n/types'

export function SiteProviders({
  children,
  initialLocale = 'es',
}: {
  children: ReactNode
  initialLocale?: Locale
}) {
  const pathname = usePathname()
  const isAdmin = pathname?.startsWith('/admin')

  return (
    <ThemeProvider defaultTheme="light" forcedTheme={isAdmin ? 'light' : undefined}>
      <LocaleProvider initialLocale={initialLocale}>
        {isAdmin ? (
          children
        ) : (
          <CalendlyBookingProvider>{children}</CalendlyBookingProvider>
        )}
        {!isAdmin ? <GooglePageTranslate /> : null}
      </LocaleProvider>
    </ThemeProvider>
  )
}
