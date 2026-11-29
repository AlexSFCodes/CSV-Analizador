import { useMemo, useRef, useState } from 'react'
import { uploadCsv } from './services/csv.api'
import type { CsvReadResult } from './types/csv'
import './App.css'

const PAGE_SIZE = 12
const iconPaths = {
  file: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M8 13h8 M8 17h5',
  plus: 'M12 5v14 M5 12h14',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2 M16 3a4 4 0 0 1 0 8 M22 21v-2a4 4 0 0 0-3-3.87 M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  check: 'M20 6 9 17l-5-5',
  alert: 'M12 8v5 M12 17h.01 M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0',
  search: 'M21 21l-4.3-4.3 M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',
}

function Icon({ name, className = '' }: { name: keyof typeof iconPaths; className?: string }) {
  return (
    <svg className={className} width="22" height="22" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={iconPaths[name]} />
    </svg>
  )
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
}

function App() {
  const inputRef = useRef<HTMLInputElement>(null)
  const uploadingRef = useRef(false)
  const [result, setResult] = useState<CsvReadResult | null>(null)
  const [fileName, setFileName] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'clients' | 'errors'>('clients')
  const [query, setQuery] = useState('')
  const [searchByAge, setSearchByAge] = useState(false)
  const [ageQuery, setAgeQuery] = useState('')
  const [page, setPage] = useState(1)

  const isAgeSearch = activeTab === 'clients' && searchByAge
  const activeQuery = isAgeSearch ? ageQuery : query

  const clients = useMemo(() => {
    const rows = result?.rows ?? []
    if (searchByAge) {
      const ageText = ageQuery.trim()
      const age = Number(ageText.replace(',', '.'))
      return rows
        .filter((row) => !ageText || row.edad === age)
        .sort((a, b) => a.edad - b.edad)
    }

    const search = normalize(query.trim())
    return rows.filter((row) => !search || normalize(Object.values(row).join(' ')).includes(search))
  }, [ageQuery, query, result, searchByAge])

  const errors = useMemo(() => {
    const search = normalize(query.trim())
    return (result?.errors ?? []).filter((item) => !search
      || normalize(`${item.rowNumber} ${item.error} ${Object.values(item.row).join(' ')}`).includes(search))
  }, [query, result])

  const failedRows = result ? new Set(result.errors.map((item) => item.rowNumber)).size : 0
  const total = activeTab === 'clients' ? clients.length : errors.length
  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const currentPage = Math.min(page, pageCount)
  const offset = (currentPage - 1) * PAGE_SIZE

  async function handleUpload(file?: File) {
    if (!file || uploadingRef.current) return

    if (!file.name.toLowerCase().endsWith('.csv')) {
      setMessage('Selecciona un archivo con extensión .csv.')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('El archivo no puede superar los 5 MB.')
      return
    }

    uploadingRef.current = true
    setIsUploading(true)
    setMessage(null)
    setResult(null)
    setFileName(file.name)
    setQuery('')
    setSearchByAge(false)
    setAgeQuery('')
    setPage(1)

    try {
      const data = await uploadCsv(file)
      setResult(data)
      setActiveTab(data.rows.length === 0 && data.errors.length > 0 ? 'errors' : 'clients')
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'No se pudo cargar el archivo.')
    } finally {
      uploadingRef.current = false
      setIsUploading(false)
    }
  }

  function switchTab(tab: 'clients' | 'errors') {
    setActiveTab(tab)
    setPage(1)
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-content">
          <div className="brand">
            <span className="brand-mark"><Icon name="users" /></span>
            <div><strong>Consulta de clientes</strong><span>Tu información, en un solo lugar</span></div>
          </div>
          <span className="workspace-label">Gestión de datos</span>
        </div>
      </header>

      <main className="main-content">
        <div className="page-heading">
          <p className="eyebrow">IMPORTACIÓN DE CLIENTES</p>
          <h1>Carga de datos desde archivo CSV</h1>
          <p>Importa tu archivo para consultar clientes y revisar los registros que necesitan atención.</p>
        </div>

        <section className={`upload-card ${isDragging ? 'is-dragging' : ''}`} aria-labelledby="upload-title"
          aria-busy={isUploading}
          onDragOver={(event) => { event.preventDefault(); if (!isUploading) setIsDragging(true) }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setIsDragging(false)
            if (uploadingRef.current) return
            if (event.dataTransfer.files.length !== 1) {
              setMessage('Sube un solo archivo CSV a la vez.')
              return
            }
            void handleUpload(event.dataTransfer.files[0])
          }}>
          <div className="upload-icon"><Icon name="file" /></div>
          <h2 id="upload-title">{isUploading ? 'Estamos procesando tu archivo' : 'Tus datos empiezan aquí'}</h2>
          <p>{isUploading ? fileName : 'Arrastra tu archivo CSV aquí o selecciónalo desde tu equipo.'}</p>
          <input ref={inputRef} type="file" accept=".csv,text/csv" hidden aria-label="Seleccionar archivo CSV"
            onChange={(event) => {
              const file = event.currentTarget.files?.[0]
              event.currentTarget.value = ''
              void handleUpload(file)
            }} />
          <button className="primary-button" type="button" disabled={isUploading}
            onClick={() => inputRef.current?.click()}>
            {isUploading ? <span className="spinner" aria-hidden="true" /> : <Icon name="plus" />}
            {isUploading ? 'Procesando archivo…' : 'Subir archivo'}
          </button>
          <span className="upload-hint">Formato CSV · UTF-8 · Hasta 5 MB</span>
          <div className="schema-hint">Encabezados: <code>id, nombre, email, ciudad, edad, extra</code></div>
        </section>

        {message && <div className="error-banner" role="alert"><Icon name="alert" /><span>{message}</span></div>}

        <div className="upload-status" role="status" aria-live="polite">
          {result && <><span className="success-icon"><Icon name="check" /></span>
            <span><strong>Archivo procesado</strong><span className="uploaded-filename">{fileName}</span></span>
            <span className="column-count">{result.totalColumns} columnas</span></>}
        </div>

        <section className="stats-grid" aria-label="Resumen de la carga">
          <article className="stat-card"><span className="stat-icon neutral"><Icon name="file" /></span>
            <div><p>Filas leídas</p><strong>{result ? result.totalRows.toLocaleString('es') : '—'}</strong></div></article>
          <article className="stat-card"><span className="stat-icon positive"><Icon name="users" /></span>
            <div><p>Clientes válidos</p><strong>{result ? result.rows.length.toLocaleString('es') : '—'}</strong></div></article>
          <article className="stat-card"><span className="stat-icon warning"><Icon name="alert" /></span>
            <div><p>Filas con errores</p><strong>{result ? failedRows.toLocaleString('es') : '—'}</strong></div></article>
        </section>

        <section className="results-card" aria-labelledby="results-title" aria-busy={isUploading}>
          <div className="results-heading"><div><h2 id="results-title">Detalle de la carga</h2>
            <p>{result ? 'Consulta los registros y errores de tu archivo.' : 'Aquí encontrarás los resultados de tu archivo.'}</p></div></div>

          {result ? <>
            <div className="results-toolbar">
              <div className="view-switch" role="group" aria-label="Vista de resultados">
                <button type="button" aria-pressed={activeTab === 'clients'} onClick={() => switchTab('clients')}>
                  Clientes <span>{result.rows.length}</span></button>
                <button type="button" aria-pressed={activeTab === 'errors'} onClick={() => switchTab('errors')}>
                  Errores <span>{result.errors.length}</span></button>
              </div>
              <div className="results-search">
                {activeTab === 'clients' && (
                  <label className="search-mode">
                    <span className="sr-only">Buscar por</span>
                    <select value={searchByAge ? 'age' : 'general'} onChange={(event) => {
                      setSearchByAge(event.target.value === 'age')
                      setPage(1)
                    }}>
                      <option value="general">Búsqueda general</option>
                      <option value="age">Edad: menor a mayor</option>
                    </select>
                  </label>
                )}
                <label className="search-box">
                  <Icon name="search" />
                  <span className="sr-only">{isAgeSearch ? 'Buscar por edad exacta' : 'Buscar en los resultados'}</span>
                  <input
                    type="search"
                    inputMode={isAgeSearch ? 'decimal' : 'search'}
                    placeholder={isAgeSearch ? 'Edad exacta (opcional)' : 'Buscar por nombre, correo, ciudad…'}
                    value={activeQuery}
                    onChange={(event) => {
                      if (isAgeSearch) setAgeQuery(event.target.value)
                      else setQuery(event.target.value)
                      setPage(1)
                    }}
                  />
                </label>
              </div>
            </div>

            {total > 0 ? <div className="table-scroll" tabIndex={0} role="region" aria-label="Tabla de resultados">
              {activeTab === 'clients' ? <table>
                <caption className="sr-only">Clientes válidos del archivo CSV</caption>
                <thead><tr><th>ID</th><th>Cliente</th><th>Correo electrónico</th><th>Ciudad</th><th aria-sort={isAgeSearch ? 'ascending' : undefined}>Edad</th><th>Extra</th></tr></thead>
                <tbody>{clients.slice(offset, offset + PAGE_SIZE).map((row, index) => <tr key={`${row.id}-${offset + index}`}>
                  <td className="id-cell">{row.id}</td><td className="name-cell">{row.nombre}</td><td>{row.email}</td>
                  <td>{row.ciudad}</td><td>{row.edad}</td><td>{row.extra || <span className="muted">—</span>}</td>
                </tr>)}</tbody>
              </table> : <table className="errors-table">
                <caption className="sr-only">Errores encontrados en las filas del CSV</caption>
                <thead><tr><th>Fila del CSV</th><th>Cliente</th><th>Problema encontrado</th></tr></thead>
                <tbody>{errors.slice(offset, offset + PAGE_SIZE).map((item, index) => <tr key={`${item.rowNumber}-${offset + index}`}>
                  <td><span className="row-badge">Fila {item.rowNumber}</span></td>
                  <td className="error-client"><strong>{item.row.nombre || 'Sin nombre'}</strong><span>ID: {item.row.id || 'Sin ID'}</span></td>
                  <td><span>{item.error}</span><details className="row-details"><summary>Ver fila original</summary>
                    <dl>{Object.entries(item.row).map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value || '(vacío)'}</dd></div>)}</dl>
                  </details></td>
                </tr>)}</tbody>
              </table>}
            </div> : <div className="empty-state compact"><Icon name={activeTab === 'clients' ? 'users' : 'check'} />
              <h3>{activeQuery.trim() ? 'No encontramos coincidencias' : activeTab === 'errors' ? 'Sin errores encontrados' : 'No hay clientes para mostrar'}</h3>
              <p>{activeQuery.trim() ? (isAgeSearch ? 'Prueba con otra edad.' : 'Prueba con otro dato.') : result.totalRows === 0
                ? 'El archivo no contiene registros de clientes.' : activeTab === 'clients'
                  ? 'Revisa los errores del archivo para corregir los registros.' : 'Los registros pasaron las validaciones actuales.'}</p></div>}

            <div className="table-footer"><span>{total === 0 ? '0 resultados' : `${offset + 1}–${Math.min(offset + PAGE_SIZE, total)} de ${total} resultados`}</span>
              <div className="pagination"><button type="button" disabled={currentPage === 1} onClick={() => setPage(currentPage - 1)}>Anterior</button>
                <span>Página {currentPage} de {pageCount}</span>
                <button type="button" disabled={currentPage >= pageCount} onClick={() => setPage(currentPage + 1)}>Siguiente</button></div></div>
          </> : <div className="empty-state"><span className="empty-icon"><Icon name="users" /></span>
            <h3>{isUploading ? 'Preparando tus resultados…' : 'Aún no hay clientes cargados'}</h3>
            <p>{isUploading ? 'Estamos leyendo los registros de tu archivo.' : 'Sube un archivo CSV para comenzar tu consulta.'}</p></div>}
        </section>
        <footer className="page-footer">Consulta de clientes <span>Importa. Revisa. Consulta.</span></footer>
      </main>
    </div>
  )
}

export default App
