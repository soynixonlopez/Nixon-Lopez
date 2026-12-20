import { generateQuoteSummaryPdfBuffer, type QuoteSummaryLine } from '@/lib/pdf/generateQuoteSummaryPdf'
import { extractQuoteServiceSnapshots } from '@/lib/quote-pricing'

export type AdminQuoteRow = {
  id: string
  created_at: string
  client_first_name: string
  client_last_name: string
  client_email: string
  company?: string | null
  service_label?: string | null
  service_id?: string | null
  total_amount?: number | null
  raw_payload?: unknown
}

function parseQuoteLinesFromPayload(raw: Record<string, unknown>): QuoteSummaryLine[] {
  const breakdown = raw.breakdown
  if (!breakdown || typeof breakdown !== 'object' || Array.isArray(breakdown)) return []
  const lines = (breakdown as { lines?: unknown }).lines
  if (!Array.isArray(lines)) return []
  const out: QuoteSummaryLine[] = []
  for (const item of lines) {
    if (!item || typeof item !== 'object') continue
    const label = typeof (item as { label?: unknown }).label === 'string' ? (item as { label: string }).label : ''
    const amountRaw = (item as { amount?: unknown }).amount
    const amount = typeof amountRaw === 'number' && Number.isFinite(amountRaw) ? amountRaw : 0
    if (label || amount) out.push({ label: label || 'Ítem', amount })
  }
  return out
}

export async function generateQuotePdfBufferFromQuoteRow(quote: AdminQuoteRow): Promise<Uint8Array> {
  const raw =
    quote.raw_payload && typeof quote.raw_payload === 'object' && !Array.isArray(quote.raw_payload)
      ? (quote.raw_payload as Record<string, unknown>)
      : {}
  const selectedServices = extractQuoteServiceSnapshots(raw)
  const lines = parseQuoteLinesFromPayload(raw)
  const monthly = selectedServices.some((service) => service.monthly) || raw.monthly === true
  const totalFromServices = selectedServices.reduce((sum, service) => sum + service.total, 0)
  const total =
    quote.total_amount != null && Number.isFinite(Number(quote.total_amount))
      ? Number(quote.total_amount)
      : totalFromServices

  return generateQuoteSummaryPdfBuffer({
    quoteId: quote.id,
    clientFirstName: quote.client_first_name,
    clientLastName: quote.client_last_name,
    clientEmail: quote.client_email,
    company: quote.company,
    serviceLabel: quote.service_label?.trim() || 'Cotización',
    createdAtIso: quote.created_at,
    lines,
    services: selectedServices.map((service) => ({
      label: service.label,
      total: service.total,
      offerPoints: service.offerPoints,
    })),
    total,
    monthly,
  })
}
