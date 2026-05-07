// ============================================
// DataTable — Tabla genérica configurable
//
// La belleza de este componente es que no sabe nada de "clientes" ni
// "productos". Recibe una config y unos datos, los pinta. Mismo componente
// sirve para los 4 recursos.
// ============================================
import LoadingSpinner from './LoadingSpinner'

export default function DataTable({ config, data, loading, error, search, onDelete }) {
  if (loading) return <LoadingSpinner />

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg text-sm">
        <p className="font-medium">Error al cargar los datos</p>
        <p className="text-red-700 text-xs mt-1">{error}</p>
      </div>
    )
  }

  // Filtrado en cliente: para los datasets que devuelve el backend (3-100
  // registros) es instantáneo. Si llegáramos a miles, usaríamos
  // server-side search con query params.
  const term = search.toLowerCase().trim()
  const filtered = term
    ? data.filter(row =>
        config.searchFields.some(f =>
          String(row[f] ?? '').toLowerCase().includes(term)
        )
      )
    : data

  return (
    <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              {config.columns.map(c => (
                <th key={c.key} className="text-left px-4 py-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">
                  {c.label}
                </th>
              ))}
              {config.canDelete && <th className="px-4 py-3"></th>}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={config.columns.length + (config.canDelete ? 1 : 0)} className="text-center py-12 text-slate-400 text-sm">
                  {term ? `Sin resultados para "${search}"` : 'Sin datos para mostrar'}
                </td>
              </tr>
            ) : (
              filtered.map(row => (
                <tr key={row.id} className="border-b border-slate-100 hover:bg-slate-50">
                  {config.columns.map(c => {
                    const value = row[c.key]
                    const empty = value === null || value === undefined || value === ''
                    return (
                      <td key={c.key} className="px-4 py-3 text-slate-700">
                        {empty
                          ? <span className="text-slate-300">—</span>
                          : (c.format ? c.format(value) : String(value))}
                      </td>
                    )
                  })}
                  {config.canDelete && (
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => onDelete(row.id)}
                        className="text-red-500 hover:text-red-700 text-xs"
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}
