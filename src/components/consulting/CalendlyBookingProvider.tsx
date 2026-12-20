'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { X } from 'lucide-react'
import { CALENDLY_BOOKING_URL, CALENDLY_PREFACE } from '@/lib/calendly'

type CalendlyApi = {
  initInlineWidget: (options: { url: string; parentElement: HTMLElement }) => void
}

declare global {
  interface Window {
    Calendly?: CalendlyApi
  }
}

type ContextValue = {
  openBooking: () => void
  closeBooking: () => void
}

const CalendlyBookingContext = createContext<ContextValue | null>(null)

let calendlyLoadPromise: Promise<void> | null = null

function loadCalendlyAssets(): Promise<void> {
  if (typeof window === 'undefined') return Promise.resolve()
  if (window.Calendly) return Promise.resolve()
  if (calendlyLoadPromise) return calendlyLoadPromise

  calendlyLoadPromise = new Promise((resolve, reject) => {
    if (!document.querySelector('link[data-calendly-widget]')) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = 'https://assets.calendly.com/assets/external/widget.css'
      link.dataset.calendlyWidget = 'true'
      document.head.appendChild(link)
    }

    const existing = document.querySelector('script[data-calendly-widget]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () => reject(new Error('Calendly script failed')))
      return
    }

    const script = document.createElement('script')
    script.src = 'https://assets.calendly.com/assets/external/widget.js'
    script.async = true
    script.dataset.calendlyWidget = 'true'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Calendly script failed'))
    document.body.appendChild(script)
  })

  return calendlyLoadPromise
}

export function CalendlyBookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const widgetHostRef = useRef<HTMLDivElement>(null)
  const widgetMountedRef = useRef(false)
  const titleId = useId()

  const openBooking = useCallback(() => setOpen(true), [])
  const closeBooking = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBooking()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, closeBooking])

  useEffect(() => {
    if (!open || !widgetHostRef.current) return
    let cancelled = false

    void (async () => {
      try {
        await loadCalendlyAssets()
        if (cancelled || !widgetHostRef.current || !window.Calendly) return
        if (widgetMountedRef.current) return
        widgetHostRef.current.innerHTML = ''
        window.Calendly.initInlineWidget({
          url: CALENDLY_BOOKING_URL,
          parentElement: widgetHostRef.current,
        })
        widgetMountedRef.current = true
      } catch {
        /* fallback link visible in UI */
      }
    })()

    return () => {
      cancelled = true
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      widgetMountedRef.current = false
      if (widgetHostRef.current) widgetHostRef.current.innerHTML = ''
    }
  }, [open])

  return (
    <CalendlyBookingContext.Provider value={{ openBooking, closeBooking }}>
      {children}
      {open ? (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
          role="presentation"
        >
          <button
            type="button"
            className="absolute inset-0 bg-ink/80 backdrop-blur-sm"
            aria-label="Cerrar reserva"
            onClick={closeBooking}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative z-[101] flex max-h-[min(94vh,900px)] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-mineral/30 bg-ivory text-ink shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-mineral/20 px-5 py-4 sm:px-6">
              <div className="min-w-0 pr-2">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-mineral">
                  {CALENDLY_PREFACE.title}
                </p>
                <h2 id={titleId} className="font-serif mt-1 text-xl text-ink sm:text-2xl">
                  Agenda tu sesión
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-mineral-dark sm:text-[15px]">
                  {CALENDLY_PREFACE.lead}
                </p>
              </div>
              <button
                type="button"
                onClick={closeBooking}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-mineral/25 text-ink transition hover:bg-ink/5"
                aria-label="Cerrar"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid shrink-0 gap-3 border-b border-mineral/15 px-5 py-4 text-sm text-mineral-dark sm:grid-cols-2 sm:px-6">
              <div>
                <p className="mb-2 font-medium text-ink">Qué conversamos</p>
                <ul className="space-y-1.5">
                  {CALENDLY_PREFACE.topics.map((t) => (
                    <li key={t} className="flex gap-2">
                      <span className="text-accent" aria-hidden>
                        ·
                      </span>
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-xs leading-relaxed sm:self-end">{CALENDLY_PREFACE.disclaimer}</p>
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-white">
              <div ref={widgetHostRef} className="calendly-inline-widget min-h-[480px] w-full" />
            </div>

            <div className="border-t border-mineral/15 px-5 py-3 text-center sm:px-6">
              <a
                href={CALENDLY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent hover:underline"
              >
                Abrir Calendly en una pestaña nueva
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </CalendlyBookingContext.Provider>
  )
}

export function useCalendlyBooking() {
  const ctx = useContext(CalendlyBookingContext)
  if (!ctx) {
    throw new Error('useCalendlyBooking must be used within CalendlyBookingProvider')
  }
  return ctx
}

export function useOptionalCalendlyBooking() {
  return useContext(CalendlyBookingContext)
}

/** Clientes fuera del provider (blog legacy): abre URL directa */
export function openCalendlyFallback() {
  window.open(CALENDLY_BOOKING_URL, '_blank', 'noopener,noreferrer')
}