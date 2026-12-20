import { NextResponse } from 'next/server'
import { ADMIN_EMAIL } from '@/lib/admin-constants'
import { buildClientDocumentFilename } from '@/lib/document-filename'
import {
  ensureClientProjectFolder,
  googleDriveConfigured,
  uploadPdfToDriveFolder,
} from '@/lib/google-drive-storage'
import { generateContractPdfBuffer } from '@/lib/pdf/generateContractPdf'
import { generateQuotePdfBufferFromQuoteRow, type AdminQuoteRow } from '@/lib/quote-pdf-from-record'
import { createClient } from '@/lib/supabase/server'
import type { ServiceContractRecord } from '@/lib/types/contract'

function companyFromTerms(terms: ServiceContractRecord['terms_payload']): string | null {
  if (!terms || typeof terms !== 'object') return null
  const client = (terms as Record<string, unknown>).client
  if (client && typeof client === 'object' && !Array.isArray(client)) {
    const empresa = (client as Record<string, unknown>).empresa
    if (typeof empresa === 'string' && empresa.trim()) return empresa.trim()
  }
  const company = (terms as Record<string, unknown>).company
  return typeof company === 'string' && company.trim() ? company.trim() : null
}

export async function POST(request: Request) {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()
  if (!user || user.email !== ADMIN_EMAIL) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
  }

  if (!googleDriveConfigured()) {
    return NextResponse.json(
      {
        error:
          'Google Drive no está configurado en el servidor. Añade GOOGLE_SERVICE_ACCOUNT_JSON y GOOGLE_DRIVE_WEB_PROJECTS_ROOT_FOLDER_ID en Vercel.',
      },
      { status: 503 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'JSON inválido' }, { status: 400 })
  }
  const kind = (body as { kind?: unknown }).kind
  const id = typeof (body as { id?: unknown }).id === 'string' ? (body as { id: string }).id : ''
  if ((kind !== 'quote' && kind !== 'contract') || !id) {
    return NextResponse.json({ error: 'Parámetros kind (quote|contract) e id requeridos' }, { status: 400 })
  }

  try {
    if (kind === 'quote') {
      const { data, error } = await supabase.from('quotes').select('*').eq('id', id).single()
      if (error || !data) return NextResponse.json({ error: 'Cotización no encontrada' }, { status: 404 })
      const quote = data as AdminQuoteRow
      const clientName = `${quote.client_first_name} ${quote.client_last_name}`.trim()
      const pdf = await generateQuotePdfBufferFromQuoteRow(quote)
      const filename = buildClientDocumentFilename({
        kind: 'Cotizacion',
        clientName,
        company: quote.company,
        ref: quote.id.slice(0, 8).toUpperCase(),
      })
      const { folderId, folderName } = await ensureClientProjectFolder(clientName, quote.company)
      const uploaded = await uploadPdfToDriveFolder({ folderId, filename, pdf })
      return NextResponse.json({
        ok: true,
        folderName,
        filename: uploaded.name,
        webViewLink: uploaded.webViewLink,
        replaced: uploaded.replaced,
      })
    }

    const { data, error } = await supabase.from('service_contracts').select('*').eq('id', id).single()
    if (error || !data) return NextResponse.json({ error: 'Contrato no encontrado' }, { status: 404 })
    const contract = data as ServiceContractRecord
    const pdf = await generateContractPdfBuffer(contract)
    const company = companyFromTerms(contract.terms_payload)
    const filename = buildClientDocumentFilename({
      kind: 'Contrato',
      clientName: contract.client_name,
      company,
      ref: contract.contract_number,
    })
    const { folderId, folderName } = await ensureClientProjectFolder(contract.client_name, company)
    const uploaded = await uploadPdfToDriveFolder({ folderId, filename, pdf })
    return NextResponse.json({
      ok: true,
      folderName,
      filename: uploaded.name,
      webViewLink: uploaded.webViewLink,
      replaced: uploaded.replaced,
    })
  } catch (e) {
    console.error('google-drive/save', e)
    const message = e instanceof Error ? e.message : 'Error al guardar en Drive'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}

export async function GET() {
  return NextResponse.json({ configured: googleDriveConfigured() })
}
