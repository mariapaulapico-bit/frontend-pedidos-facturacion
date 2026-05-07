// ============================================
// Tabs — Selector de qué recurso mostrar
//
// Es un componente "controlado": no guarda su propio estado, lo recibe
// del padre vía props (activeTab) y avisa al padre cuando cambia (onChange).
// Esto permite que App.jsx sea la única fuente de verdad sobre qué tab
// está activa.
// ============================================
import { TABLES, TAB_KEYS } from '../config/tables'

export default function Tabs({ activeTab, onChange }) {
  return (
    <nav className="flex gap-1 border-b border-slate-200 overflow-x-auto">
      {TAB_KEYS.map(key => {
        const isActive = activeTab === key
        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={`px-4 py-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
              isActive
                ? 'border-slate-800 text-slate-800'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            {TABLES[key].label}
          </button>
        )
      })}
    </nav>
  )
}
