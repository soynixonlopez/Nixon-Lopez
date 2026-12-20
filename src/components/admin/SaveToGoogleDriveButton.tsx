'use client'

import { useEffect, useState } from 'react'
import { CloudUpload } from 'lucide-react'

type Props = {
  kind: 'quote' | 'contract'
  documentId: string
}

export function SaveToGoogleDriveButton({ kind, documentId }: Props) {
  const [configured, setConfigured] = useState<boolean | null>(null)
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    let cancelled = false
    fetch('/api/admin/google-drive/save', { credentials: 'same-origin' })
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled) setConfigured(Boolean(data.configured))
      })
      .catch(() => {
        if (!cancelled) setConfigured(false)
      })
    return () => {
      cancelled = true
    }
  }, [])

  if (configured === false) return null

  async function save() {
    setBusy(true)
    setMessage(null)
    try {
      const res = await fetch('/api/admin/google-drive/save', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ kind, id: documentId }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setMessage(typeof data.error === 'string' ? data.error : 'No se pudo guardar en Drive')
        return
      }
      const folder = typeof data.folderName === 'string' ? data.folderName : 'cliente'
      setMessage(`Guardado en Drive / ${folder}`)
      if (typeof data.webViewLink === 'string' && data.webViewLink) {
        window.open(data.webViewLink, '_blank', 'noopener,noreferrer')
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="inline-flex flex-col items-start gap-1">
      <button
        type="button"
        onClick={save}
        disabled={busy || configured !== true}
        className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-50"
        title="Proyectos webs documents → carpeta del cliente"
      >
        <CloudUpload className="w-4 h-4" />
        {busy ? 'Guardando…' : 'Guardar en Drive'}
      </button>
      {message ? <span className="text-xs text-slate-500 max-w-[14rem]">{message}</span> : null}
    </div>
  )
}
