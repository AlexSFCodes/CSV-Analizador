import type { CsvReadResult } from '../types/csv'

export async function uploadCsv(file: File): Promise<CsvReadResult> {
  const form = new FormData()
  form.append('file', file)

  let response: Response

  try {
    // El navegador añade el Content-Type y el separador del formulario.
    response = await fetch('/api/csv', {
      method: 'POST',
      body: form,
      signal: AbortSignal.timeout(30_000),
    })
  } catch {
    throw new Error('No pudimos completar la carga. Comprueba la conexión e inténtalo de nuevo.')
  }

  let data: unknown

  try {
    data = await response.json()
  } catch {
    throw new Error('No se pudo procesar el archivo. Inténtalo de nuevo en unos momentos.')
  }

  if (!response.ok) {
    const message = data && typeof data === 'object' && 'error' in data && typeof data.error === 'string'
      ? data.error
      : 'No se pudo procesar el archivo CSV.'
    throw new Error(message)
  }

  if (!data || typeof data !== 'object'
    || !('totalRows' in data) || typeof data.totalRows !== 'number'
    || !('totalColumns' in data) || typeof data.totalColumns !== 'number'
    || !('rows' in data) || !Array.isArray(data.rows)
    || !('errors' in data) || !Array.isArray(data.errors)) {
    throw new Error('La respuesta de la carga no es válida. Inténtalo de nuevo.')
  }

  return data as CsvReadResult
}
