// ============================================
// Header — Barra superior con título, estado de API y refresh
// ============================================
import { useHealth } from '../hooks/useHealth'

export default function Header({ onRefresh }) {
  const status = useHealth()

  // Mapeo de estado a colores y texto. Mejor que un if/else.
  const statusConfig = {
    unknown: { dot: 'bg-slate-400', text: 'Verificando…' },
    up:      { dot: 'bg-green-500', text: 'API en línea' },
    down:    { dot: 'bg-red-500',   text: 'API caída'    }
  }
  const { dot, text } = statusConfig[status]

  return (
    <header className="bg-white border-b border-slate-200 px-4 sm:px-8 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-800">
            📊 Dashboard de Pedidos
          </h1>
          <p className="text-sm text-slate-500">Sistema de Pedidos y Facturación</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-lg text-sm">
            <span className={`w-2 h-2 rounded-full ${dot}`}></span>
            <span className="text-slate-600">{text}</span>
          </div>
          <button
            onClick={onRefresh}
            className="px-4 py-1.5 bg-slate-800 text-white text-sm rounded-lg hover:bg-slate-700"
          >
            Actualizar
          </button>
        </div>
      </div>
    </header>
  )
}
