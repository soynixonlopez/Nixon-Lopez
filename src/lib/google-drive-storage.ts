import { google } from 'googleapis'
const DRIVE_SCOPE = 'https://www.googleapis.com/auth/drive'

function escapeDriveQueryValue(value: string) {
  return value.replace(/\\/g, '\\\\').replace(/'/g, "\\'")
}

export function googleDriveConfigured() {
  return Boolean(process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim() && process.env.GOOGLE_DRIVE_WEB_PROJECTS_ROOT_FOLDER_ID?.trim())
}

function driveClient() {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON?.trim()
  const rootId = process.env.GOOGLE_DRIVE_WEB_PROJECTS_ROOT_FOLDER_ID?.trim()
  if (!raw || !rootId) {
    throw new Error(
      'Google Drive no está configurado. Define GOOGLE_SERVICE_ACCOUNT_JSON y GOOGLE_DRIVE_WEB_PROJECTS_ROOT_FOLDER_ID en Vercel.',
    )
  }
  let credentials: Record<string, unknown>
  try {
    credentials = JSON.parse(raw) as Record<string, unknown>
  } catch {
    throw new Error('GOOGLE_SERVICE_ACCOUNT_JSON no es un JSON válido.')
  }
  const auth = new google.auth.GoogleAuth({
    credentials,
    scopes: [DRIVE_SCOPE],
  })
  return { drive: google.drive({ version: 'v3', auth }), rootId }
}

export function clientFolderName(clientName: string, company?: string | null) {
  const name = clientName.trim() || 'Cliente'
  const co = company?.trim()
  const base = co ? `${name} — ${co}` : name
  return base.replace(/[\\/:*?"<>|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 120) || name
}

async function findChildFolder(drive: ReturnType<typeof google.drive>, parentId: string, name: string) {
  const q = [
    "mimeType='application/vnd.google-apps.folder'",
    `'${parentId}' in parents`,
    'trashed=false',
    `name='${escapeDriveQueryValue(name)}'`,
  ].join(' and ')
  const res = await drive.files.list({
    q,
    fields: 'files(id,name)',
    pageSize: 1,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  })
  return res.data.files?.[0]?.id ?? null
}

async function createFolder(drive: ReturnType<typeof google.drive>, parentId: string, name: string) {
  const created = await drive.files.create({
    requestBody: {
      name,
      mimeType: 'application/vnd.google-apps.folder',
      parents: [parentId],
    },
    fields: 'id',
    supportsAllDrives: true,
  })
  const id = created.data.id
  if (!id) throw new Error('No se pudo crear la carpeta en Drive.')
  return id
}

export async function ensureClientProjectFolder(clientName: string, company?: string | null) {
  const { drive, rootId } = driveClient()
  const folderName = clientFolderName(clientName, company)
  const existing = await findChildFolder(drive, rootId, folderName)
  const folderId = existing ?? (await createFolder(drive, rootId, folderName))
  return { folderId, folderName }
}

export async function uploadPdfToDriveFolder(input: {
  folderId: string
  filename: string
  pdf: Uint8Array
  mimeType?: string
}) {
  const { drive } = driveClient()
  const mimeType = input.mimeType ?? 'application/pdf'
  const q = [
    `'${input.folderId}' in parents`,
    'trashed=false',
    `name='${escapeDriveQueryValue(input.filename)}'`,
  ].join(' and ')
  const existing = await drive.files.list({
    q,
    fields: 'files(id)',
    pageSize: 1,
    supportsAllDrives: true,
    includeItemsFromAllDrives: true,
  })
  const media = { mimeType, body: Buffer.from(input.pdf) }
  const existingId = existing.data.files?.[0]?.id
  if (existingId) {
    const updated = await drive.files.update({
      fileId: existingId,
      media,
      fields: 'id, webViewLink, name',
      supportsAllDrives: true,
    })
    return {
      fileId: updated.data.id!,
      webViewLink: updated.data.webViewLink ?? null,
      name: updated.data.name ?? input.filename,
      replaced: true,
    }
  }
  const created = await drive.files.create({
    requestBody: {
      name: input.filename,
      parents: [input.folderId],
      mimeType,
    },
    media,
    fields: 'id, webViewLink, name',
    supportsAllDrives: true,
  })
  return {
    fileId: created.data.id!,
    webViewLink: created.data.webViewLink ?? null,
    name: created.data.name ?? input.filename,
    replaced: false,
  }
}
